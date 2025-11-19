import { Client } from '@notionhq/client';

/**
 * STRATA Post interface matching Notion database schema
 */
export interface StrataPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  tags: string[];
  publishedAt: string | null;
  status: 'Draft' | 'Published' | 'Archived';
}

/**
 * Notion database property types for type safety
 */
interface NotionPostPage {
  id: string;
  created_time: string;
  properties: {
    'Goal name': {
      title: Array<{
        text: {
          content: string;
        };
      }>;
    };
    Topic?: {
      select?: {
        name: string;
      };
    };
    Status?: {
      status?: {
        name: string;
      };
    };
    Text?: {
      rich_text: Array<{
        text: {
          content: string;
        };
      }>;
    };
    Slug?: {
      rich_text: Array<{
        text: {
          content: string;
        };
      }>;
    };
    Excerpt?: {
      rich_text: Array<{
        text: {
          content: string;
        };
      }>;
    };
  };
}

/**
 * Initialize Notion client with environment variables
 */
const getNotionClient = (): Client | null => {
  const token = process.env.NOTION_TOKEN;
  
  if (!token) {
    console.warn('NOTION_TOKEN not found in environment variables');
    return null;
  }
  
  return new Client({
    auth: token,
  });
};

/**
 * Get database ID from environment variables
 */
const getDatabaseId = (): string | null => {
  const databaseId = process.env.NOTION_DATABASE_ID;
  
  if (!databaseId) {
    console.warn('NOTION_DATABASE_ID not found in environment variables');
    return null;
  }
  
  return databaseId;
};

/**
 * Helper function to extract plain text from Notion rich text array
 */
const extractPlainText = (richTextArray: Array<{ text: { content: string } }>): string => {
  return richTextArray?.map(item => item.text.content).join('') || '';
};



/**
 * Fetch the actual page content from Notion (the blocks/content of the page)
 */
const getPageContent = async (pageId: string): Promise<string> => {
  const notion = getNotionClient();
  
  if (!notion) {
    return '';
  }
  
  try {
    const response = await fetch(`https://api.notion.com/v1/blocks/${pageId}/children`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${process.env.NOTION_TOKEN}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      console.error('Error fetching page content:', response.status, response.statusText);
      return '';
    }
    
    const data = await response.json() as { results: Array<Record<string, unknown>> };
    
    // Extract text content from blocks until we hit "Detail" section
    let content = '';
    let hitDetailSection = false;
    
    for (const block of data.results) {
      // Stop when we hit a heading that says "Detail"
      if (block.type === 'heading_1' || block.type === 'heading_2' || block.type === 'heading_3') {
        const headingText = extractBlockText(block);
        if (headingText.toLowerCase().includes('detail')) {
          hitDetailSection = true;
          break;
        }
      }
      
      if (hitDetailSection) break;
      
      // Extract text from different block types
      const blockText = extractBlockText(block);
      if (blockText) {
        content += blockText + '\n\n';
      }
    }
    
    return content.trim();
  } catch (error) {
    console.error(`Error fetching content for page ${pageId}:`, error);
    return '';
  }
};

/**
 * Extract text content from a Notion block
 */
/* eslint-disable @typescript-eslint/no-explicit-any */
const extractBlockText = (block: any): string => {
  if (!block) return '';
  
  const getRichText = (obj: any): any[] => {
    return obj?.rich_text || [];
  };
  
  switch (block.type) {
    case 'paragraph':
      return extractRichTextArray(getRichText(block.paragraph));
    case 'heading_1':
      return '# ' + extractRichTextArray(getRichText(block.heading_1));
    case 'heading_2':
      return '## ' + extractRichTextArray(getRichText(block.heading_2));
    case 'heading_3':
      return '### ' + extractRichTextArray(getRichText(block.heading_3));
    case 'bulleted_list_item':
      return '- ' + extractRichTextArray(getRichText(block.bulleted_list_item));
    case 'numbered_list_item':
      return '1. ' + extractRichTextArray(getRichText(block.numbered_list_item));
    case 'quote':
      return '> ' + extractRichTextArray(getRichText(block.quote));
    case 'callout':
      return extractRichTextArray(getRichText(block.callout));
    case 'toggle':
      return extractRichTextArray(getRichText(block.toggle));
    default:
      return '';
  }
};

/**
 * Extract text from Notion rich text array
 */
const extractRichTextArray = (richTextArray: any[]): string => {
  return richTextArray?.map((item: any) => item.plain_text || '').join('') || '';
};

/**
 * Transform Notion page to StrataPost (now with actual content)
 */
const transformNotionPageToPost = async (page: NotionPostPage): Promise<StrataPost> => {
  const properties = page.properties;
  const title = extractPlainText(properties['Goal name']?.title || []);
  
  // Generate slug from title if not provided
  const slug = extractPlainText(properties.Slug?.rich_text || []) || 
    title.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)+/g, '');
  
  // Use title as excerpt if not provided
  const excerpt = extractPlainText(properties.Excerpt?.rich_text || []) || 
    title + ' - Comprehensive treatment and recovery information.';
  
  // Handle Topic field (it's a select, not multi_select in your database)
  const topicTag = properties.Topic?.select?.name;
  const tags = topicTag ? [topicTag] : ['Health', 'Recovery'];
  
  // Use created_time as publishedAt since you don't have a Published At field
  const publishedAt = page.created_time || new Date().toISOString();
  
  // Map status - treat "Waiting for Approval" as published for now
  const status = properties.Status?.status?.name;
  const mappedStatus = status === 'Waiting for Approval' ? 'Published' : 'Draft';
  
  // Fetch the actual page content
  const content = await getPageContent(page.id);
  
  console.log(`Transforming post: "${title}" with slug: "${slug}"`);
  
  return {
    id: page.id,
    slug,
    title,
    excerpt,
    content: content || excerpt, // Use fetched content or fall back to excerpt
    tags,
    publishedAt,
    status: mappedStatus as 'Draft' | 'Published' | 'Archived',
  };
};

/**
 * Fetch all posts from Notion database
 * @param statusFilter Optional status filter ('Published', 'Draft', 'Archived')
 * @returns Promise<StrataPost[]>
 */
export const getAllPosts = async (): Promise<StrataPost[]> => {
  const notion = getNotionClient();
  const databaseId = getDatabaseId();
  
  if (!notion || !databaseId) {
    console.error('Notion client or database ID not available');
    return [];
  }
  
  try {
    // Build query filter
    const queryOptions: {
      filter?: {
        property: string;
        select: {
          equals: string;
        };
      };
      sorts?: Array<{
        property: string;
        direction: 'ascending' | 'descending';
      }>;
    } = {
      // No sorting for now - we'll add this back once we know the field names
    };
    
    // Remove filter for now to get all records and see the data structure
    // if (statusFilter) {
    //   queryOptions.filter = {
    //     property: 'Status',
    //     select: {
    //       equals: statusFilter
    //     }
    //   };
    // }
    
    // Debug: Log the request details
    console.log('Database ID:', databaseId);
    console.log('Token exists:', !!process.env.NOTION_TOKEN);
    console.log('Token starts with:', process.env.NOTION_TOKEN?.substring(0, 10) + '...');
    
    // Query the database directly using the API
    const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.NOTION_TOKEN}`,
        'Content-Type': 'application/json',
        'Notion-Version': '2022-06-28',
      },
      body: JSON.stringify(queryOptions),
    });

    if (!response.ok) {
      console.error('Notion API Response:', await response.text());
      throw new Error(`Notion API error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    
    // Debug: Log the first result to see the data structure
    console.log('First Notion result:', JSON.stringify((data as { results: unknown[] })?.results?.[0], null, 2));
    
    // Transform results to StrataPost format
    const results = (data as { results: Array<unknown> }).results;
    const validPages = results.filter((page: unknown): page is NotionPostPage => 
      typeof page === 'object' && page !== null && 'properties' in page
    );

    // Transform pages to posts (handling async)
    const postPromises = validPages.map(page => transformNotionPageToPost(page));
    const allPosts = await Promise.all(postPromises);
    
    const posts = allPosts.filter(post => post.slug && post.title); // Filter out invalid posts
    
    console.log(`Successfully fetched ${posts.length} posts from Notion`);
    return posts;
    
  } catch (error) {
    console.error('Error fetching posts from Notion:', error);
    return [];
  }
};

/**
 * Fetch a single post by slug
 * @param slug The post slug to search for
 * @returns Promise<StrataPost | null>
 */
export const getPostBySlug = async (slug: string): Promise<StrataPost | null> => {
  // For now, get all posts and find the matching slug
  // This is because your database doesn't have a separate Slug field
  try {
    const allPosts = await getAllPosts();
    const matchingPost = allPosts.find(post => post.slug === slug);
    return matchingPost || null;
  } catch (error) {
    console.error(`Error fetching post with slug "${slug}":`, error);
    return null;
  }
};

/**
 * Get all published posts (convenience function)
 * @returns Promise<StrataPost[]>
 */
export const getPublishedPosts = async (): Promise<StrataPost[]> => {
  return getAllPosts();
};

/**
 * Get all post slugs for static generation
 * @returns Promise<string[]>
 */
export const getAllPostSlugs = async (): Promise<string[]> => {
  const posts = await getPublishedPosts();
  return posts.map(post => post.slug).filter(Boolean);
};

/**
 * Validate Notion environment configuration
 * @returns boolean indicating if Notion is properly configured
 */
export const validateNotionConfig = (): boolean => {
  const token = process.env.NOTION_TOKEN;
  const databaseId = process.env.NOTION_DATABASE_ID;
  
  if (!token || !databaseId) {
    console.warn('Notion configuration incomplete:', {
      hasToken: !!token,
      hasDatabaseId: !!databaseId
    });
    return false;
  }
  
  return true;
};
