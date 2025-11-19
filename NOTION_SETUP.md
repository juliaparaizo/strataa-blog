# Notion CMS Setup for STRATAA Blog

This blog is configured to use Notion as a Content Management System. Here's how to set it up:

## 1. Create a Notion Database

Create a new database in Notion with the following properties:

### Required Properties:
- **Title** (Title type) - The blog post title
- **Slug** (Text type) - URL-friendly version of the title (e.g., "ai-corporate-governance")
- **Excerpt** (Text type) - Short description for previews
- **Status** (Select type) - Options: "Draft", "Published"
- **Published Date** (Date type) - When the post should be published
- **Section** (Select type) - Post category (e.g., "Strategy & Governance", "Technology", "Insight")
- **Tags** (Multi-select type) - Topic tags for the post

### Optional Properties:
- **Dek** (Text type) - Optional subtitle or description line

## 2. Get Your Notion Credentials

### Create a Notion Integration:
1. Go to https://www.notion.so/my-integrations
2. Click "New integration"
3. Give it a name (e.g., "STRATAA Blog")
4. Select your workspace
5. Copy the "Internal Integration Token"

### Share Your Database:
1. Open your blog database in Notion
2. Click "Share" in the top-right
3. Invite your integration by pasting the integration name
4. Give it "Can edit" permissions

### Get Database ID:
1. Open your database in Notion
2. Copy the URL - it looks like: `https://notion.so/workspace/DATABASE_ID?v=...`
3. The DATABASE_ID is the long string of characters

## 3. Configure Environment Variables

Update your `.env.local` file with your credentials:

```
NOTION_TOKEN=secret_your_integration_token_here
NOTION_DATABASE_ID=your_database_id_here
```

## 4. Content Structure

Each blog post should be created as a page in your Notion database. The page content becomes the article body, and the database properties become the metadata.

### Supported Content Types:
- Paragraphs
- Headings (H1, H2, H3)
- Bulleted lists
- Numbered lists
- Quotes
- Code blocks
- Dividers

## 5. Publishing Workflow

1. Create a new page in your Notion database
2. Fill in all the required properties
3. Write your content in the page body
4. Set Status to "Published" when ready
5. The blog will automatically fetch and display published posts

## Fallback Mode

If Notion credentials are not configured or there's an API error, the blog will use fallback static posts defined in `src/lib/posts.ts`. This ensures the site always works during development or if Notion is unavailable.
