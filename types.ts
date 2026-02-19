
export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  metrics: {
    label: string;
    value: string;
    delta: string;
  }[];
  tags: string[];
  description: string;
  logicDiagram?: string;
}

export interface Pillar {
  id: string;
  title: string;
  description: string;
  logic: string;
  impact: string;
  icon: string;
  subServices: string[];
}

export interface RoadmapItem {
  year: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Planned';
  description: string;
}

export interface Message {
  role: 'user' | 'assistant';
  content: string;
  type?: 'qualification' | 'strategy' | 'standard';
}

export type UserType = 'eCommerce' | 'Agency' | 'Investor' | 'Peer' | 'Unknown';

export interface UserContext {
  type: UserType;
  intent: string;
  qualified: boolean;
}
