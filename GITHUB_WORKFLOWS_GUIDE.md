# GitHub Actions Workflows for STRATAA Blog 🚀

## Available Workflow Options

I've created three GitHub Actions workflows for the STRATAA blog auto-publishing system. Choose the one that best fits your needs:

### 1. **Full-Featured Workflow** (`auto-publish.yml`)
**Best for: Production use with comprehensive monitoring**

```yaml
name: Auto-Publish STRATAA Blog Post
schedule: '0 9 */2 * *'  # Every other day at 09:00 UTC
```

**Features:**
- ✅ Environment validation
- 📝 Detailed logging and output capture  
- 🏗️ Conditional site building (only when post published)
- 🚀 Multiple deployment platform support (Vercel + Netlify)
- 📱 Rich Slack notifications
- 📊 Comprehensive summary reporting
- 🛡️ Error handling and HTTP status checking
- ⏱️ 15-minute timeout protection

### 2. **Simple Workflow** (`simple-publish.yml`) 
**Best for: Minimal setup and straightforward automation**

```yaml
name: STRATAA Blog Auto-Publisher (Simple)  
schedule: '0 9 */2 * *'  # Every other day at 09:00 UTC
```

**Features:**
- 🎯 Focused on core functionality
- 📦 npm-based dependency management
- 🏗️ Always builds site after publishing attempt
- 🚀 Single deploy hook support
- 🚀 Lightweight and easy to understand

### 3. **PNPM Workflow** (`pnpm-publish.yml`)
**Best for: Projects using PNPM package manager**

```yaml
name: STRATAA Blog Auto-Publisher (PNPM)
schedule: '0 9 */2 * *'  # Every other day at 09:00 UTC  
```

**Features:**
- ⚡ PNPM for faster installs
- 💾 Advanced caching with pnpm store
- 🔒 Frozen lockfile for reproducible builds
- 🚀 Dual deployment support (Vercel + Netlify)
- 📦 Optimized for PNPM-based projects

## 🔧 Required GitHub Secrets

All workflows require these secrets in your repository settings:

### **Essential Secrets:**
```
NOTION_TOKEN=secret_your_integration_token_here
NOTION_DATABASE_ID=your_database_id_here
```

### **Deployment Secrets (Optional):**
```bash
# For Vercel deployment
VERCEL_DEPLOY_HOOK=https://api.vercel.com/v1/integrations/deploy/...

# For Netlify deployment  
NETLIFY_BUILD_HOOK=https://api.netlify.com/build_hooks/...

# For generic deployment (simple workflow)
DEPLOY_HOOK=https://your-deployment-service.com/hooks/...

# For Slack notifications (full workflow only)
SLACK_WEBHOOK_URL=https://hooks.slack.com/services/...
```

## 🎯 Workflow Comparison

| Feature | Full (`auto-publish.yml`) | Simple (`simple-publish.yml`) | PNPM (`pnpm-publish.yml`) |
|---------|---------------------------|--------------------------------|---------------------------|
| **Environment Validation** | ✅ | ❌ | ❌ |
| **Conditional Building** | ✅ | ❌ | ❌ |
| **Detailed Logging** | ✅ | ❌ | ❌ |
| **Multiple Deploy Targets** | ✅ | ❌ | ✅ |
| **Slack Notifications** | ✅ | ❌ | ❌ |
| **Error Handling** | ✅ | Basic | Basic |
| **Package Manager** | npm | npm | pnpm |
| **Setup Complexity** | Medium | Low | Medium |
| **Lines of Code** | ~120 | ~35 | ~65 |

## 🚀 Quick Setup Guide

### **Step 1: Choose Your Workflow**
- **Production sites**: Use `auto-publish.yml` (comprehensive)  
- **Simple projects**: Use `simple-publish.yml` (minimal)
- **PNPM users**: Use `pnpm-publish.yml` (optimized)

### **Step 2: Configure Secrets**
Go to your GitHub repository → Settings → Secrets and variables → Actions → New repository secret

Add the required `NOTION_TOKEN` and `NOTION_DATABASE_ID` secrets.

### **Step 3: Add Deployment Hooks** (Optional)
Add deployment platform secrets based on where your site is hosted.

### **Step 4: Enable and Test**
1. Commit the workflow file to your repository
2. Go to Actions tab → Select your workflow → "Run workflow" 
3. Monitor the first run to ensure everything works
4. The workflow will then run automatically every other day at 09:00 UTC

## ⏰ Cron Schedule Explanation

All workflows use: `'0 9 */2 * *'`

- `0 9` = 09:00 (9 AM) 
- `*/2` = Every other day
- `* *` = Any month, any day of week

**Alternative schedules:**
```yaml
# Daily at 9 AM UTC
- cron: '0 9 * * *'

# Every Monday, Wednesday, Friday at 2 PM UTC  
- cron: '0 14 * * 1,3,5'

# Twice per week (Tuesday and Friday at 10 AM UTC)
- cron: '0 10 * * 2,5'
```

## 🛠 Customization Examples

### **Change Publishing Schedule**
Edit the cron expression in your chosen workflow:
```yaml
schedule:
  - cron: '0 14 */3 * *'  # Every 3 days at 2 PM UTC
```

### **Add Custom Deploy Hook**
For other platforms, modify the deployment step:
```yaml
- name: Trigger custom deployment
  env:
    CUSTOM_HOOK: ${{ secrets.CUSTOM_DEPLOY_HOOK }}
  run: |
    if [ ! -z "$CUSTOM_HOOK" ]; then
      curl -X POST -H "Authorization: Bearer ${{ secrets.API_TOKEN }}" "$CUSTOM_HOOK"
    fi
```

### **Add Email Notifications**
```yaml
- name: Send email notification
  if: failure()
  uses: dawidd6/action-send-mail@v3
  with:
    server_address: smtp.gmail.com
    server_port: 587
    username: ${{ secrets.EMAIL_USERNAME }}
    password: ${{ secrets.EMAIL_PASSWORD }}
    subject: STRATA Blog Publishing Failed
    body: The automated blog publishing workflow has failed. Please check the logs.
    to: admin@strata.com
```

## 🔍 Monitoring and Debugging

### **Check Workflow Status:**
1. Go to your repository's "Actions" tab
2. Look for "Auto-Publish STRATA Blog Post" workflow
3. Click on recent runs to see detailed logs

### **Common Issues:**
- **❌ Secrets not configured**: Add required GitHub secrets
- **❌ No posts published**: Normal if no draft posts available
- **❌ Build failures**: Check Next.js build errors in logs
- **❌ Deploy hook failures**: Verify webhook URLs are correct

### **Success Indicators:**
- ✅ Green checkmark on workflow run
- 📝 "Post published successfully" in logs  
- 🌐 New post appears on live site after deployment
- 📱 Slack notification received (if configured)

## 🎯 Recommended Setup

For most STRATAA blog setups, I recommend:

1. **Start with `simple-publish.yml`** for initial testing
2. **Upgrade to `auto-publish.yml`** for production use  
3. **Use `pnpm-publish.yml`** if you prefer PNPM

This gives you a robust, automated publishing system that maintains your blog's content schedule while providing full monitoring and deployment integration! 🚀
