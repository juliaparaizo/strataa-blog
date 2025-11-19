import { Client } from '@notionhq/client';
import { Post } from '../types/blog';

// Initialize Notion client
const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

const databaseId = process.env.NOTION_DATABASE_ID!;

// Helper function to extract text from Notion rich text
function getPlainText(richText: Array<{ text: { content: string } }>): string {
  return richText?.map(item => item.text.content).join('') || '';
}

// Helper function to format date
function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

// Fetch all published posts from Notion
export async function getNotionPosts(): Promise<Post[]> {
  try {
    // Use the request method that's available in v5.4.0
    const response = await notion.request({
      method: 'post',
      path: `/databases/${databaseId}/query`,
      body: {
        filter: {
          property: 'Status',
          select: {
            equals: 'Published'
          }
        },
        sorts: [
          {
            property: 'Published Date',
            direction: 'descending'
          }
        ]
      }
    });

    const posts: Post[] = [];

    for (const page of (response as { results: Array<unknown> }).results) {
      const notionPage = page as {
        id: string;
        properties: {
          Title: { title: Array<{ text: { content: string } }> };
          Slug: { rich_text: Array<{ text: { content: string } }> };
          Excerpt: { rich_text: Array<{ text: { content: string } }> };
          Dek: { rich_text: Array<{ text: { content: string } }> };
          'Published Date': { date: { start: string } | null };
          Section: { select: { name: string } | null };
          Tags: { multi_select: Array<{ name: string }> };
        };
      };
      
      const post: Post = {
        slug: getPlainText(notionPage.properties.Slug?.rich_text),
        title: getPlainText(notionPage.properties.Title?.title),
        excerpt: getPlainText(notionPage.properties.Excerpt?.rich_text),
        dek: getPlainText(notionPage.properties.Dek?.rich_text) || undefined,
        date: notionPage.properties['Published Date']?.date 
          ? formatDate(notionPage.properties['Published Date'].date.start)
          : '',
        section: notionPage.properties.Section?.select?.name || 'Insight',
        tags: notionPage.properties.Tags?.multi_select?.map(tag => tag.name) || [],
      };

      // Only add posts with required fields
      if (post.slug && post.title && post.excerpt) {
        posts.push(post);
      }
    }

    return posts;
  } catch (error) {
    console.error('Error fetching posts from Notion:', error);
    return [];
  }
}

// Fetch a single post by slug from Notion
export async function getNotionPostBySlug(slug: string): Promise<Post | null> {
  try {
    const response = await notion.request({
      method: 'post',
      path: `/databases/${databaseId}/query`,
      body: {
        filter: {
          and: [
            {
              property: 'Status',
              select: {
                equals: 'Published'
              }
            },
            {
              property: 'Slug',
              rich_text: {
                equals: slug
              }
            }
          ]
        }
      }
    });

    const results = (response as { results: Array<unknown> }).results;
    if (results.length === 0) {
      return null;
    }

    const notionPage = results[0] as {
      id: string;
      properties: {
        Title: { title: Array<{ text: { content: string } }> };
        Slug: { rich_text: Array<{ text: { content: string } }> };
        Excerpt: { rich_text: Array<{ text: { content: string } }> };
        Dek: { rich_text: Array<{ text: { content: string } }> };
        'Published Date': { date: { start: string } | null };
        Section: { select: { name: string } | null };
        Tags: { multi_select: Array<{ name: string }> };
      };
    };
    
    // Get the page content
    const content = await getNotionPageContent(notionPage.id);
    
    const post: Post = {
      slug: getPlainText(notionPage.properties.Slug?.rich_text),
      title: getPlainText(notionPage.properties.Title?.title),
      excerpt: getPlainText(notionPage.properties.Excerpt?.rich_text),
      dek: getPlainText(notionPage.properties.Dek?.rich_text) || undefined,
      date: notionPage.properties['Published Date']?.date 
        ? formatDate(notionPage.properties['Published Date'].date.start)
        : '',
      section: notionPage.properties.Section?.select?.name || 'Insight',
      tags: notionPage.properties.Tags?.multi_select?.map(tag => tag.name) || [],
      content: content,
    };

    return post;
  } catch (error) {
    console.error('Error fetching post from Notion:', error);
    return null;
  }
}

// Get page content as markdown-like text
async function getNotionPageContent(pageId: string): Promise<string> {
  try {
    const response = await notion.blocks.children.list({
      block_id: pageId,
    });

    let content = '';

    for (const block of response.results) {
      if ('type' in block) {
        content += convertBlockToMarkdown(block as {
          type: string;
          [key: string]: unknown;
        });
      }
    }

    return content;
  } catch (error) {
    console.error('Error fetching page content:', error);
    return '';
  }
}

// Convert Notion block to markdown
function convertBlockToMarkdown(block: {
  type: string;
  [key: string]: unknown;
}): string {
  const type = block.type;
  
  switch (type) {
    case 'paragraph':
      return `${getPlainText((block.paragraph as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n\n`;
    
    case 'heading_1':
      return `# ${getPlainText((block.heading_1 as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n\n`;
    
    case 'heading_2':
      return `## ${getPlainText((block.heading_2 as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n\n`;
    
    case 'heading_3':
      return `### ${getPlainText((block.heading_3 as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n\n`;
    
    case 'bulleted_list_item':
      return `- ${getPlainText((block.bulleted_list_item as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n`;
    
    case 'numbered_list_item':
      return `1. ${getPlainText((block.numbered_list_item as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n`;
    
    case 'quote':
      return `> ${getPlainText((block.quote as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n\n`;
    
    case 'code':
      return `\`\`\`\n${getPlainText((block.code as { rich_text: Array<{ text: { content: string } }> })?.rich_text)}\n\`\`\`\n\n`;
    
    case 'divider':
      return `---\n\n`;
    
    default:
      return '';
  }
}
