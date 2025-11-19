import { Post } from '../types/blog';
import { 
  getAllPosts, 
  getPostBySlug as getNotionPostBySlug,
  validateNotionConfig,
  type StrataPost 
} from './notion-client';

// Helper function to convert StrataPost to Post format
function convertStrataPostToPost(strataPost: StrataPost): Post {
  return {
    slug: strataPost.slug,
    title: strataPost.title,
    excerpt: strataPost.excerpt,
    content: strataPost.content,
    date: strataPost.publishedAt 
      ? new Date(strataPost.publishedAt).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      : new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        }),
    section: strataPost.tags[0] || 'Insight', // Use first tag as section
    tags: strataPost.tags,
  };
}

// Fallback posts for development/demo
const fallbackPosts: Post[] = [
  {
    slug: "ai-corporate-governance",
    title: "The Future of Corporate Governance in an AI-Driven World",
    excerpt: "As artificial intelligence reshapes business operations, corporate governance frameworks must evolve to address new risks, opportunities, and stakeholder expectations. We examine the strategic imperatives for boards and leadership teams.",
    dek: "How boards and leadership teams can navigate the strategic imperatives of AI transformation while maintaining effective governance.",
    date: "November 18, 2025",
    section: "Strategy & Governance",
    tags: ["AI & Technology", "Corporate Governance", "Strategy"],
    content: `
# The Future of Corporate Governance in an AI-Driven World

Artificial intelligence is fundamentally reshaping how organizations operate, make decisions, and create value. As these technologies become increasingly central to business strategy, corporate governance frameworks must evolve to address unprecedented risks, opportunities, and stakeholder expectations.

## The Governance Challenge

Traditional governance structures were designed for a different era—one where decision-making processes were predominantly human-driven and business models changed incrementally. Today's AI-powered organizations operate at speeds and scales that challenge conventional oversight mechanisms.

**Key governance areas requiring immediate attention:**

- **Algorithmic Decision-Making**: How do boards oversee decisions made by AI systems?
- **Data Stewardship**: What frameworks ensure responsible data usage and privacy protection?
- **Risk Management**: How do organizations identify and mitigate AI-specific risks?
- **Stakeholder Impact**: What mechanisms ensure AI deployment considers broader societal implications?

## Strategic Imperatives for Leadership

Forward-thinking organizations are embedding AI governance into their core strategic planning processes. This requires leadership teams to develop new competencies and governance structures.

### 1. Board Composition and Expertise

Modern boards need directors with technical literacy and experience in AI governance. This doesn't mean every director needs to be a technologist, but the collective board must understand AI's strategic implications and operational realities.

### 2. Governance Frameworks

Organizations are developing comprehensive AI governance frameworks that address:
- Ethical AI principles and their practical implementation
- Risk assessment and mitigation strategies
- Performance monitoring and accountability measures
- Stakeholder engagement and transparency requirements

### 3. Operational Integration

Effective AI governance requires integration across all organizational levels, from strategic planning to operational execution. This includes establishing clear roles, responsibilities, and reporting structures for AI-related decisions.

## The Path Forward

The organizations that thrive in an AI-driven world will be those that view governance not as a constraint on innovation, but as a strategic enabler. By developing robust governance frameworks early, these organizations can move faster and with greater confidence than competitors who treat governance as an afterthought.

**Key recommendations:**

1. **Assess current governance capabilities** against AI-specific risks and opportunities
2. **Develop board-level AI literacy** through education and strategic recruitment
3. **Establish clear governance frameworks** that balance innovation with responsibility
4. **Implement monitoring and accountability mechanisms** for AI system performance
5. **Engage stakeholders proactively** in governance discussions and decisions

The future belongs to organizations that can harness AI's transformative power while maintaining the trust and confidence of all stakeholders. This requires governance frameworks that are both robust and adaptive—capable of evolving as quickly as the technologies they oversee.
    `
  },
  {
    slug: "strategic-risk-management",
    title: "Beyond Compliance: Strategic Risk Management for Modern Enterprises",
    excerpt: "Traditional risk management approaches are insufficient for today's complex business environment. We explore how leading organizations are reimagining risk as a strategic advantage rather than merely a compliance obligation.",
    dek: "How leading organizations transform risk management from compliance overhead into competitive advantage.",
    date: "November 15, 2025",
    section: "Risk & Strategy",
    tags: ["Risk Management", "Strategy", "Compliance"],
    content: `
# Beyond Compliance: Strategic Risk Management for Modern Enterprises

The traditional view of risk management as a defensive, compliance-driven function is increasingly outdated. In today's dynamic business environment, organizations that view risk management as a strategic enabler—rather than a necessary burden—are gaining significant competitive advantages.

## Rethinking Risk Management

Modern enterprises face an unprecedented array of risks: cyber threats, regulatory changes, supply chain disruptions, climate impacts, and technological obsolescence. The organizations that thrive are those that have fundamentally reimagined their approach to risk.

**From Reactive to Proactive**: Instead of responding to risks after they materialize, leading organizations are building predictive capabilities that identify and address potential threats before they impact operations.

**From Cost Center to Value Creator**: Risk management functions are evolving from overhead costs to strategic partners that enable growth, innovation, and competitive differentiation.

## Strategic Risk Management Framework

### 1. Risk as Competitive Intelligence

Organizations are leveraging risk assessment processes to gain deeper insights into market dynamics, competitor vulnerabilities, and emerging opportunities. By understanding risks that competitors may be overlooking or mismanaging, companies can identify strategic advantages.

### 2. Integrated Decision Making

Rather than treating risk management as a separate function, leading organizations are embedding risk considerations into all strategic decisions. This integration ensures that risk insights inform—rather than constrain—strategic initiatives.

### 3. Dynamic Risk Models

Static risk assessments are being replaced by dynamic models that continuously monitor and update risk profiles based on real-time data and changing conditions. These models enable organizations to adapt quickly to emerging threats and opportunities.

## Implementation Strategies

### Building Risk Intelligence Capabilities

Organizations are investing in advanced analytics, AI-driven monitoring systems, and cross-functional teams that can translate risk data into strategic insights.

### Governance and Culture

Effective strategic risk management requires governance structures that balance oversight with agility, and cultures that view informed risk-taking as essential to competitive success.

### Stakeholder Engagement

Modern risk management involves ongoing dialogue with all stakeholders—investors, customers, regulators, and communities—to understand evolving expectations and build trust through transparency.

## The Strategic Advantage

Organizations that successfully implement strategic risk management approaches report several key benefits:

- **Enhanced Decision Making**: Better risk intelligence leads to more informed strategic choices
- **Improved Resilience**: Proactive risk management reduces the impact of disruptions
- **Competitive Differentiation**: Superior risk management becomes a source of competitive advantage
- **Stakeholder Confidence**: Transparent, strategic approaches to risk build trust with all stakeholders

The future belongs to organizations that view risk not as something to be minimized, but as something to be understood, managed, and leveraged for strategic advantage.
    `
  },
  {
    slug: "law-technology-convergence",
    title: "The Convergence of Law and Technology: Navigating Digital Transformation",
    excerpt: "As technology becomes increasingly central to business strategy, legal and business leaders must work together to navigate regulatory complexities while driving innovation in the digital age.",
    dek: "A framework for legal and business leaders to collaborate effectively on digital transformation initiatives.",
    date: "November 12, 2025",
    section: "Legal Innovation",
    tags: ["Legal Technology", "Digital Transformation", "Innovation"],
    content: `
# The Convergence of Law and Technology: Navigating Digital Transformation

The relationship between law and technology has evolved from occasional intersection to fundamental convergence. As digital transformation becomes central to business strategy, legal and business leaders must develop new frameworks for collaboration that enable innovation while managing regulatory and operational risks.

## The New Reality

Technology decisions are increasingly legal decisions, and legal decisions increasingly have technological implications. This convergence requires both legal and business professionals to develop cross-functional competencies and collaborative approaches.

**Key convergence areas:**

- **Data governance and privacy regulations**
- **AI ethics and algorithmic accountability**
- **Cybersecurity and compliance frameworks**
- **Digital contracts and automation**
- **Intellectual property in digital products**

## Collaborative Framework

### 1. Shared Strategic Planning

Legal and business teams must be involved in strategic planning from the earliest stages. This means lawyers understanding business objectives and business leaders understanding legal constraints and opportunities.

### 2. Cross-Functional Teams

Organizations are establishing permanent cross-functional teams that include legal, technology, business, and compliance professionals. These teams ensure that all perspectives are considered in decision-making processes.

### 3. Continuous Education

Both legal and business professionals need ongoing education about emerging technologies, regulatory developments, and their intersection. This includes understanding not just what technologies do, but how they create legal and business risks and opportunities.

## Practical Implementation

### Technology-Informed Legal Strategy

Legal teams are developing capabilities in:
- **Legal technology tools** that automate routine tasks and improve efficiency
- **Data analysis** for legal research and compliance monitoring
- **Risk modeling** that incorporates technological factors

### Legally-Informed Business Strategy

Business teams are incorporating legal considerations into:
- **Product development** processes and technology selection
- **Market entry** strategies in regulated industries
- **Partnership and vendor** relationships involving data sharing

## Managing Regulatory Complexity

The regulatory landscape for technology is complex and rapidly evolving. Organizations need frameworks for:

### Regulatory Intelligence

Monitoring and analyzing regulatory developments across multiple jurisdictions and their implications for technology strategies.

### Compliance by Design

Building compliance considerations into technology architectures and business processes from the beginning, rather than retrofitting compliance after implementation.

### Stakeholder Engagement

Engaging proactively with regulators, industry groups, and other stakeholders to shape regulatory approaches and build relationships that support innovation.

## The Path Forward

Success in this convergent landscape requires organizations to:

1. **Break down silos** between legal, business, and technology functions
2. **Invest in cross-functional education** and capability development
3. **Develop collaborative governance** structures and decision-making processes
4. **Build regulatory intelligence** capabilities that inform strategic decisions
5. **Create feedback loops** that enable continuous learning and adaptation

The organizations that master this convergence will be those that view legal and technology considerations not as competing constraints, but as complementary enablers of strategic success.
    `
  },
  {
    slug: "esg-strategic-imperative",
    title: "ESG as Strategic Imperative: Beyond Reporting to Value Creation",
    excerpt: "Environmental, social, and governance considerations have evolved from compliance requirements to strategic differentiators. How forward-thinking organizations are embedding ESG into their core business strategy.",
    dek: "How forward-thinking organizations transform ESG from compliance overhead into strategic value creation.",
    date: "November 8, 2025",
    section: "Sustainability & Strategy",
    tags: ["ESG", "Sustainability", "Strategy"],
    content: `
# ESG as Strategic Imperative: Beyond Reporting to Value Creation

Environmental, Social, and Governance (ESG) considerations have evolved far beyond compliance requirements to become strategic differentiators in the modern business landscape. Organizations that view ESG as merely a reporting obligation are missing significant opportunities for value creation, risk mitigation, and competitive advantage.

## The Strategic Shift

The transformation of ESG from compliance checkbox to strategic imperative reflects broader changes in stakeholder expectations, market dynamics, and business value creation.

**Key drivers of this shift:**

- **Investor expectations** for sustainable returns and risk management
- **Consumer preferences** increasingly favor purpose-driven brands
- **Regulatory evolution** creating both requirements and opportunities
- **Talent attraction** as employees seek meaningful work
- **Operational efficiencies** from sustainable business practices

## Value Creation Framework

### 1. Strategic Integration

Leading organizations are embedding ESG considerations into core business strategy rather than treating them as separate initiatives. This integration creates alignment between purpose and profit.

### 2. Stakeholder Capitalism

Companies are recognizing that creating value for all stakeholders—not just shareholders—leads to more sustainable and resilient business models.

### 3. Innovation Catalyst

ESG challenges are driving innovation in products, services, and business models, creating new revenue streams and competitive advantages.

## Implementation Strategies

### Materiality Assessment

Organizations are conducting rigorous materiality assessments to identify which ESG factors are most significant to their business and stakeholders.

### Governance Integration

ESG considerations are being integrated into governance structures, executive compensation, and strategic planning processes.

### Performance Measurement

Companies are developing sophisticated measurement and reporting systems that track both ESG performance and business impact.

## The Business Case

Organizations that successfully implement strategic ESG approaches report multiple benefits:

- **Enhanced brand reputation** and customer loyalty
- **Improved access to capital** and lower borrowing costs
- **Reduced regulatory and operational risks**
- **Increased employee engagement** and retention
- **Operational cost savings** through efficiency improvements

The future belongs to organizations that view ESG not as a constraint on business performance, but as a driver of innovation, efficiency, and sustainable competitive advantage.
    `
  },
  {
    slug: "data-privacy-global-landscape",
    title: "Navigating the Global Data Privacy Landscape: A Strategic Framework",
    excerpt: "With data privacy regulations proliferating worldwide, organizations need comprehensive strategies that balance compliance requirements with business objectives and innovation imperatives.",
    dek: "A comprehensive framework for balancing global data privacy compliance with business innovation and growth objectives.",
    date: "November 5, 2025",
    section: "Privacy & Regulation",
    tags: ["Data Privacy", "Regulation", "Global Strategy"],
    content: `
# Navigating the Global Data Privacy Landscape: A Strategic Framework

The global data privacy regulatory landscape has become increasingly complex, with new laws and regulations emerging regularly across different jurisdictions. Organizations operating internationally face the challenge of maintaining compliance while preserving their ability to innovate and create value through data-driven strategies.

## The Regulatory Complexity

Today's organizations must navigate a patchwork of privacy regulations, each with its own requirements, enforcement mechanisms, and penalties.

**Major regulatory frameworks:**

- **GDPR** (European Union) - Comprehensive data protection regulation
- **CCPA/CPRA** (California) - Consumer privacy rights and business obligations
- **LGPD** (Brazil) - Data protection law modeled after GDPR
- **PIPEDA** (Canada) - Personal information protection framework
- **Emerging regulations** in Asia-Pacific, Middle East, and Africa

## Strategic Framework

### 1. Privacy by Design

Organizations are implementing privacy considerations into product development and business processes from the earliest stages, rather than retrofitting compliance measures.

### 2. Data Governance

Comprehensive data governance frameworks that address data collection, processing, storage, and deletion across all business functions and jurisdictions.

### 3. Cross-Border Data Strategy

Developing strategies for international data transfers that comply with multiple regulatory regimes while supporting business operations.

## Implementation Approach

### Regulatory Mapping

Organizations are creating comprehensive maps of applicable regulations based on their geographic presence, customer base, and data processing activities.

### Risk Assessment

Regular assessment of privacy risks across all business functions, with particular attention to high-risk processing activities and emerging regulatory requirements.

### Technology Solutions

Implementation of privacy-enhancing technologies and data management systems that support compliance while enabling business innovation.

## Balancing Innovation and Compliance

The most successful organizations are those that view privacy regulations not as barriers to innovation, but as frameworks that can guide responsible innovation.

**Key strategies include:**

- **Privacy-preserving analytics** that enable insights while protecting individual privacy
- **Consent management platforms** that enhance user experience while ensuring compliance
- **Data minimization practices** that reduce risk while maintaining business value

## Building Competitive Advantage

Organizations that excel at privacy management are finding that it becomes a source of competitive advantage:

- **Enhanced customer trust** leading to increased loyalty and engagement
- **Operational efficiencies** from improved data management practices
- **Reduced legal and reputational risks** from privacy incidents
- **Market access** in privacy-sensitive jurisdictions and industries

The future belongs to organizations that can navigate the complex global privacy landscape while continuing to innovate and create value through responsible data practices.
    `
  }
];

// Export posts with Notion integration
export async function getPosts(): Promise<Post[]> {
  if (validateNotionConfig()) {
    try {
      const notionPosts = await getAllPosts();
      const convertedPosts = notionPosts.map(convertStrataPostToPost);
      return convertedPosts.length > 0 ? convertedPosts : fallbackPosts;
    } catch (error) {
      console.error('Failed to fetch from Notion, using fallback posts:', error);
      return fallbackPosts;
    }
  }
  return fallbackPosts;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (validateNotionConfig()) {
    try {
      const post = await getNotionPostBySlug(slug);
      if (post) return convertStrataPostToPost(post);
    } catch (error) {
      console.error('Failed to fetch post from Notion, using fallback:', error);
    }
  }
  
  // Fallback to static posts
  return fallbackPosts.find((post: Post) => post.slug === slug) || null;
}

export async function getAllPostSlugs(): Promise<string[]> {
  const posts = await getPosts();
  return posts.map((post: Post) => post.slug);
}
