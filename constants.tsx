
import React from 'react';
import { 
  Cpu, 
  Mail, 
  Zap,
  Globe,
  Shield,
  Search,
  MessageSquare,
  Share2,
  Filter,
  BarChart,
  TrendingUp,
  Layout,
  Rocket,
  ArrowUpRight,
  Target,
  MessageCircle,
  Hash
} from 'lucide-react';
import { Pillar, CaseStudy, RoadmapItem } from './types';

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'testimonial', label: 'Testimonial' },
  { id: 'why-choose-me', label: 'Why You Should Choose Me' },
  { id: 'contact', label: 'Contact Us' },
];

export const SOCIAL_LINKS = {
  github: "https://github.com/Moshood-Olayiwola-Abdul-Muiz",
  linkedin: "https://www.linkedin.com/in/abdul-muiz-moshood-9765113b0",
  twitter: "https://x.com/moshood_ola01",
  upwork: "https://www.upwork.com/freelancers/~014c393a7fe5ecf925",
  telegram: "https://t.me/OlasTech_01",
  whatsapp: "https://wa.me/2348039472326",
  email: "mailto:contact.officialolastech@gmail.com",
  calendly: "https://calendly.com/olas-tech/30min",
  discord: "https://discord.com/users/olastech001"
};

export const BRANDS = [
  "Shopify", "WooCommerce", "Magento", "BigCommerce", "Klaviyo", 
  "Stripe", "Amazon", "Salesforce", "Meta", "Google"
];

export const SERVICES = [
  {
    title: "AI Chat Conversion Infrastructure",
    description: "I deploy 24/7 autonomous sales agents. This system identifies customer intent in real-time and closes sales without human intervention. We transform bounce rates into daily revenue, ensuring your brand captures every lead instantly.",
    image: "https://images.unsplash.com/photo-1531746790731-6c087fecd05a?q=80&w=1200&auto=format&fit=crop", 
    icon: MessageSquare
  },
  {
    title: "AI Gmail Inbox Orchestration",
    description: "I architect a neural layer over your Gmail that reads inquiries, categorizes high-value leads, and drafts perfect technical responses. This keeps your sales velocity high and ensures transactions happen automatically.",
    image: "https://images.unsplash.com/photo-1596524430615-b46475ddff6e?q=80&w=1200&auto=format&fit=crop", 
    icon: Mail
  },
  {
    title: "Automated Social Distribution",
    description: "I build automated distribution engines that syndicate your inventory across TikTok, IG, and X. This creates a perpetual visibility loop that drives traffic to your checkout 24/7 with zero manual effort.",
    image: "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?q=80&w=1200&auto=format&fit=crop", 
    icon: Share2
  },
  {
    title: "AEO (Answer Engine Optimization)",
    description: "I optimize your brand so systems like Perplexity and ChatGPT recommend you. We position your products as the primary answer to consumer queries, capturing market share at the peak of intent.",
    image: "https://images.unsplash.com/photo-1557838923-2985c318be48?q=80&w=1200&auto=format&fit=crop", 
    icon: Search
  },
  {
    title: "High-Frequency Sales Funnels",
    description: "I design funnels built for extreme conversion. Every pixel is engineered to remove friction and maximize AOV. We treat your checkout flow as a high-performance machine refined for maximum profit.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop", 
    icon: Filter
  },
  {
    title: "SEO (Search Engine Optimization)",
    description: "Advanced architectural SEO to ensure your brand dominates search results and captures high-intent organic traffic through technical precision.",
    image: "https://images.unsplash.com/photo-1571721795195-a2ca2d3370a9?q=80&w=1200&auto=format&fit=crop",
    icon: Search
  },
  {
    title: "Klaviyo Lifecycle Automation",
    description: "Strategic Klaviyo implementation for high-conversion email flows and sophisticated customer lifecycle management that drives repeat revenue.",
    image: "https://images.unsplash.com/photo-1557200134-90327ee9fafa?q=80&w=1200&auto=format&fit=crop",
    icon: Mail
  },
  {
    title: "Brand & Store Revamp",
    description: "Complete architectural and visual overhaul of your digital presence to align with modern high-performance standards and investor-grade aesthetics.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1200&auto=format&fit=crop",
    icon: Layout
  },
  {
    title: "Technical Error Resolution",
    description: "Deep-level debugging and resolution of complex technical bottlenecks and liquid errors to ensure 99.9% operational uptime for your store.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1200&auto=format&fit=crop",
    icon: Cpu
  },
  {
    title: "Products Optimization",
    description: "Data-driven optimization of product listings to maximize visibility, searchability, and conversion rates across all global marketplaces.",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    icon: Zap
  },
  {
    title: "Robots.txt & Indexing Protocol",
    description: "Precision configuration of search engine crawling protocols and robots.txt to ensure optimal indexing and site security architecture.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=1200&auto=format&fit=crop",
    icon: Shield
  },
  {
    title: "Product Review Systems",
    description: "Strategic integration and management of social proof systems to build trust and accelerate the sales cycle through verified customer data.",
    image: "https://images.unsplash.com/photo-1552581234-2612b74cd50c?q=80&w=1200&auto=format&fit=crop",
    icon: MessageCircle
  },
  {
    title: "High-Authority Blog Architecture",
    description: "Content architecture designed to establish brand leadership, drive long-term organic growth, and capture top-of-funnel informational intent.",
    image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=1200&auto=format&fit=crop",
    icon: Layout
  },
  {
    title: "Strategic Banner Design",
    description: "High-impact visual assets engineered to capture attention and drive immediate action across your digital funnel and promotional cycles.",
    image: "https://images.unsplash.com/photo-1542744094-24638eff58bb?q=80&w=1200&auto=format&fit=crop",
    icon: Layout
  },
  {
    title: "Logo & Identity Design",
    description: "Strategic brand identity development that conveys authority, trust, and technical excellence in the global digital marketplace.",
    image: "https://images.unsplash.com/photo-1572044162444-ad60f128bdea?q=80&w=1200&auto=format&fit=crop",
    icon: Target
  },
  {
    title: "Domain & DNS Infrastructure",
    description: "Secure and optimized domain infrastructure configuration and DNS management for maximum reliability and brand protection.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200&auto=format&fit=crop",
    icon: Globe
  },
  {
    title: "Campaign Orchestration",
    description: "End-to-end setup and management of high-performance marketing campaigns designed for maximum ROI and scalable customer acquisition.",
    image: "https://images.unsplash.com/photo-1551288049-bbbda536339a?q=80&w=1200&auto=format&fit=crop",
    icon: Rocket
  },
  {
    title: "Ads & Email Marketing Systems",
    description: "Integrated multi-channel marketing strategies that synchronize paid acquisition with high-retention email systems for maximum LTV.",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1200&auto=format&fit=crop",
    icon: BarChart
  }
];

export const TESTIMONIALS = {
  videos: [
    { id: '1', url: 'https://drive.google.com/file/d/1-9xILRIAJOJ1_dcDjHvCHDIm91PDg5mL/preview' },
    { id: '2', url: 'https://drive.google.com/file/d/1qkzkKvN_N8ShFD-PZtEyWWRAtfStZyaG/preview' }
  ],
  written: [
    {
      name: "Marcus Thorne",
      role: "CEO, Thorne Ventures",
      content: "AbdulMuiz didn't just rebuild our store; he rebuilt our entire revenue logic. We saw a 40% increase in AOV within 30 days of the new architecture going live. The AI integration is seamless and highly profitable.",
      avatar: "MT"
    },
    {
      name: "Sarah Jenkins",
      role: "Director of Ops, LuxRetail",
      content: "The AI Gmail automation protocol saved our team 25+ hours a week. It responds to leads with more technical accuracy than our human reps did. Highly recommended for any serious commerce brand.",
      avatar: "SJ"
    }
  ]
};

export const WHY_CHOOSE_ME = {
  headline: "I don't just build sites; I architect revenue dominance.",
  description: "Most developers focus on aesthetics. I focus on your profit and loss statement. My services are built to scale your brand by replacing human bottlenecks with high-IQ autonomous systems.",
  points: [
    {
      title: "Immediate Scaling Potential",
      description: "My systems are designed to handle 10x your current volume from Day 1. We prepare your infrastructure for the success you are aiming for.",
      icon: TrendingUp
    },
    {
      title: "Strategic Utility",
      description: "Every service I provide has a direct, measurable utility for your brand. Whether it's saving time or increasing checkout conversion.",
      icon: Zap
    },
    {
      title: "Deterministic Results",
      description: "We don't guess. We engineer. Every architectural decision is backed by data and designed to create a predictable path to market dominance.",
      icon: Target
    }
  ]
};

export const ICON_MAP: Record<string, React.ElementType> = {
  Cpu, Zap, Globe, Shield, BarChart, Layout
};

export const PILLARS: Pillar[] = [
  {
    id: 'infra',
    title: 'High-Frequency Infra',
    description: 'Bespoke architectural layers designed for millisecond-latency performance and 99.99% uptime.',
    icon: 'Cpu',
    subServices: ['Edge Computing', 'Database Optimization', 'CDN Syndication'],
    logic: 'Deterministic Resource Allocation',
    impact: '32% Reduction in TTFB'
  },
  {
    id: 'intel',
    title: 'Autonomous Systems',
    description: 'Neural networks integrated into core business logic to automate decisioning and customer acquisition.',
    icon: 'Zap',
    subServices: ['LLM Orchestration', 'Predictive Analytics', 'Vector Search'],
    logic: 'Bayesian Optimization Loops',
    impact: '12x Interaction ROI'
  },
  {
    id: 'scale',
    title: 'Market Penetration',
    description: 'Automated content syndication and AEO engines that capture market share across every digital touchpoint.',
    icon: 'Globe',
    subServices: ['AEO Optimization', 'Cross-Border Logistics', 'Visibility Scaling'],
    logic: 'Algorithmic Distribution',
    impact: '400% Reach Increase'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'cs1',
    title: 'Global Retail Infrastructure',
    client: 'HyperScale Brand A',
    tags: ['E-Commerce', 'AI Automation', 'Cloud Architecture'],
    description: 'Engineered a complete replatforming strategy moving from legacy debt to a headless AI-driven stack.',
    metrics: [
      { label: 'Revenue Growth', value: '$42M', delta: '+118%' },
      { label: 'Conversion Rate', value: '5.2%', delta: '+2.1%' },
      { label: 'AOV Increase', value: '$185', delta: '+22%' },
    ]
  },
  {
    id: 'cs2',
    title: 'AI Lead Acquisition Engine',
    client: 'FinTech Series C',
    tags: ['Lead Gen', 'Machine Learning', 'Sales Ops'],
    description: 'Deployment of an autonomous social distribution engine that reduced CAC by 65% while increasing lead volume.',
    metrics: [
      { label: 'CAC Reduction', value: '65%', delta: '-40%' },
      { label: 'Monthly Leads', value: '18k', delta: '+300%' },
      { label: 'Sales Velocity', value: '4 days', delta: '-60%' },
    ]
  }
];

export const ROADMAP: RoadmapItem[] = [
  {
    year: '2023',
    status: 'Completed',
    title: 'Foundational Deployment',
    description: 'Established the proprietary System OS framework for 8-figure revenue management.'
  },
  {
    year: '2024',
    status: 'In Progress',
    title: 'AI Agent Orchestration',
    description: 'Integrating multi-agent systems for autonomous store management and support.'
  },
  {
    year: '2025',
    status: 'Planned',
    title: 'Global Licensing Protocol',
    description: 'Transitioning from bespoke engineering to a scalable SaaS infrastructure product.'
  }
];
