#!/usr/bin/env tsx
/**
 * STRATAA Blog Auto-Publisher
 * 
 * This script finds the oldest draft post in Notion and publishes it.
 * Safe to run multiple times - only publishes one post per execution.
 * 
 * Usage:
 *   npx tsx scripts/publishNextFromNotion.ts
 *   
 * Or with npm script:
 *   npm run publish:next
 */

import { Client } from '@notionhq/client';
import { config } from 'dotenv';

// Load environment variables
config();

interface NotionDraftPage {
  id: string;
  created_time: string;
  properties: {
    Title: {
      title: Array<{
        text: {
          content: string;
        };
      }>;
    };
    Slug: {
      rich_text: Array<{
        text: {
          content: string;
        };
      }>;
    };
    Status: {
      select: {
        name: string;
      } | null;
    };
  };
}

/**
 * Initialize Notion client
 */
function createNotionClient(): Client | null {
  const token = process.env.NOTION_TOKEN;
  
  if (!token) {
    console.error('❌ NOTION_TOKEN environment variable is required');
    process.exit(1);
  }
  
  return new Client({ auth: token });
}

/**
 * Get database ID from environment
 */
function getDatabaseId(): string {
  const databaseId = process.env.NOTION_DATABASE_ID;
  
  if (!databaseId) {
    console.error('❌ NOTION_DATABASE_ID environment variable is required');
    process.exit(1);
  }
  
  return databaseId;
}

/**
 * Extract plain text from Notion rich text array
 */
function extractText(richText: Array<{ text: { content: string } }>): string {
  return richText?.map(item => item.text.content).join('') || '';
}

/**
 * Find the oldest draft post by created time
 */
async function findOldestDraftPost(notion: Client, databaseId: string): Promise<NotionDraftPage | null> {
  try {
    console.log('🔍 Searching for draft posts...');
    
    const response = await notion.request({
      method: 'post',
      path: `/databases/${databaseId}/query`,
      body: {
        filter: {
          property: 'Status',
          select: {
            equals: 'Draft'
          }
        },
        sorts: [
          {
            property: 'Created time',
            direction: 'ascending'  // Oldest first
          }
        ],
        page_size: 1  // Only get the first (oldest) result
      }
    });

    const results = (response as { results: Array<unknown> }).results;
    
    if (results.length === 0) {
      return null;
    }

    return results[0] as NotionDraftPage;
    
  } catch (error) {
    console.error('❌ Error fetching draft posts:', error);
    throw error;
  }
}

/**
 * Update a Notion page to published status
 */
async function publishPost(notion: Client, pageId: string): Promise<void> {
  try {
    const today = new Date().toISOString().split('T')[0]; // YYYY-MM-DD format
    
    console.log(`📝 Publishing post with ID: ${pageId}`);
    
    await notion.request({
      method: 'patch',
      path: `/pages/${pageId}`,
      body: {
        properties: {
          'Status': {
            select: {
              name: 'Published'
            }
          },
          'Published At': {
            date: {
              start: today
            }
          }
        }
      }
    });
    
    console.log('✅ Successfully updated post status and published date');
    
  } catch (error) {
    console.error('❌ Error publishing post:', error);
    throw error;
  }
}

/**
 * Main execution function
 */
async function publishNextPost(): Promise<void> {
  console.log('🚀 STRATA Blog Auto-Publisher Starting...\n');
  
  try {
    // Initialize Notion client and get database ID
    const notion = createNotionClient();
    const databaseId = getDatabaseId();
    
    if (!notion) {
      throw new Error('Failed to initialize Notion client');
    }
    
    // Find oldest draft post
    const draftPost = await findOldestDraftPost(notion, databaseId);
    
    if (!draftPost) {
      console.log('📭 No draft posts found. All posts may already be published!');
      console.log('✨ Publishing queue is empty.\n');
      return;
    }
    
    // Extract post info for logging
    const title = extractText(draftPost.properties.Title?.title || []);
    const slug = extractText(draftPost.properties.Slug?.rich_text || []);
    const createdDate = new Date(draftPost.created_time).toLocaleDateString();
    
    console.log('📄 Found draft post:');
    console.log(`   Title: "${title}"`);
    console.log(`   Slug: "${slug}"`);
    console.log(`   Created: ${createdDate}`);
    console.log(`   Page ID: ${draftPost.id}\n`);
    
    // Publish the post
    await publishPost(notion, draftPost.id);
    
    // Success summary
    console.log('🎉 Post published successfully!');
    console.log(`   "${title}" is now live`);
    console.log(`   Slug: ${slug}`);
    console.log(`   Published Date: ${new Date().toLocaleDateString()}\n`);
    
    // Deployment hint
    console.log('💡 Next steps:');
    console.log('   - Trigger a site rebuild/redeploy to show the new post');
    console.log('   - The post will appear on your blog after the next build\n');
    
  } catch (error) {
    console.error('💥 Fatal error during publishing:');
    console.error(error);
    process.exit(1);
  }
}

/**
 * Validate environment before running
 */
function validateEnvironment(): void {
  const required = ['NOTION_TOKEN', 'NOTION_DATABASE_ID'];
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    console.error('❌ Missing required environment variables:');
    missing.forEach(key => console.error(`   - ${key}`));
    console.error('\nPlease check your .env file or environment configuration.\n');
    process.exit(1);
  }
  
  console.log('✅ Environment validation passed\n');
}

// Execute if called directly
if (require.main === module) {
  validateEnvironment();
  publishNextPost()
    .then(() => {
      console.log('🏁 Script completed successfully!');
      process.exit(0);
    })
    .catch((error) => {
      console.error('💥 Script failed:', error.message);
      process.exit(1);
    });
}

export { publishNextPost };
