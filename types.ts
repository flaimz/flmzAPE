
export interface Student {
  id: string;
  name: string;
  iepTimeline: IepTimeline;
  iepGoals: IepGoal[];
  serviceMinutes: Service[];
  documents: SpedDocument[];
  parentCommunications: Communication[];
  sessionLog: Session[];
}

export interface IepTimeline {
  ardIepDate: string;
  annualReviewDate: string;
  reevaluationDate: string;
}

export interface IepGoal {
  id: string;
  goal: string;
  progress: number;
  lastUpdated: string;
}

export interface Service {
  id: string;
  name: string;
  provider: string;
  provided: number;
  total: number;
}

export interface SpedDocument {
  id: string;
  name: string;
  uploadDate: string;
  uploader: string;
  version?: number;
  history?: DocumentVersion[];
}

export interface DocumentVersion {
    id: string;
    name: string;
    uploadDate: string;
    uploader: string;
}

export interface Communication {
  id: string;
  description: string;
  type: 'Meeting' | 'Email' | 'Phone Call';
  date: string;
}

export interface Session {
  id: string;
  date: string;
  service: string;
  provider: string;
  intervention: string;
  progress: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}
