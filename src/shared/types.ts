/** The shapes the views read from arra's HTTP API (the same fields core's frontend/src/api/oracle.ts declares). */
export interface MapDocument {
  id: string;
  type: string;
  source_file: string;
  concepts: string[];
  chunk_ids?: string[];
  project: string | null;
  x: number;
  y: number;
  z?: number;
  created_at: string | null;
}

export interface Document {
  id: string;
  type: 'principle' | 'learning' | 'retro';
  content: string;
  source_file: string;
  concepts: string[];
  project?: string;
  source?: 'fts' | 'vector' | 'hybrid';
  score?: number;
  distance?: number;
  model?: string;
  created_at?: string;
}

export interface SearchResult {
  results: Document[];
  total: number;
  totalCapped?: boolean;
  query: string;
}

export interface Stats {
  total: number;
  by_type?: Record<string, number>;
  by_type_files?: Record<string, number>;
  last_indexed?: string;
  is_stale?: boolean;
  vault_repo?: string;
  vector?: { enabled: boolean; count: number; collection: string };
  vectors?: Array<{ key: string; model: string; collection: string; count: number; enabled: boolean }>;
}

export interface OracleProject {
  project: string;
  docs: number;
  types: number;
  last_indexed: number;
}

export interface OracleIdentity {
  oracle_name: string;
  source: string;
  last_seen: number;
  actions: number;
}

export interface OraclesResponse {
  identities: OracleIdentity[];
  projects: OracleProject[];
  total_projects: number;
  total_identities: number;
  counting?: boolean;
}

export interface MapResponse {
  documents: MapDocument[];
  total: number;
  pca_info?: unknown;
}
