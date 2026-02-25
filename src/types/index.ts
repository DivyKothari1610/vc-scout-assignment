export interface Company {
  id: string;
  name: string;
  domain: string;
  description: string;
  industry: string;
  location: string;
  employeeCount: number;
  fundingStage: string;
  totalFunding: number; // in millions
  foundedYear: number;
}

export interface EnrichedData {
  summary: string;
  whatTheyDo: string[];
  keywords: string[];
  derivedSignals: { signal: string; rationale: string }[];
  sources: { url: string; timestamp: string }[];
}

export interface List {
  id: string;
  name: string;
  companyIds: string[];
  createdAt: number;
}

export interface SavedSearch {
  id: string;
  name: string;
  filters: any; // update later
  createdAt: number;
}
