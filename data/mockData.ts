
import { Student } from '../types';

export const STUDENT_DATA: Student = {
  id: "123456789",
  name: "Alex Johnson",
  iepTimeline: {
    ardIepDate: "09/15/2023",
    annualReviewDate: "09/15/2024",
    reevaluationDate: "09/15/2026",
  },
  iepGoals: [
    { id: "goal1", goal: "Improve expressive language", progress: 75, lastUpdated: "08/20/2024" },
    { id: "goal2", goal: "Enhance fine motor skills", progress: 50, lastUpdated: "08/20/2024" },
    { id: "goal3", goal: "Increase social interaction", progress: 60, lastUpdated: "08/20/2024" },
  ],
  serviceMinutes: [
    { id: "serv1", name: "Speech Therapy", provider: "Sarah Miller", provided: 45, total: 60 },
    { id: "serv2", name: "Occupational Therapy", provider: "David Lee", provided: 30, total: 30 },
    { id: "serv3", name: "Physical Therapy", provider: "Emily Chen", provided: 20, total: 30 },
    { id: "serv4", name: "Counseling", provider: "Michael Brown", provided: 30, total: 30 },
    { id: "serv5", name: "Adapted PE", provider: "Jessica White", provided: 30, total: 30 },
    { id: "serv6", name: "Assistive Tech", provider: "Robert Green", provided: 15, total: 15 },
  ],
  documents: [
    {
      id: "doc1",
      name: "IEP_2023-2024_Signed.pdf",
      uploadDate: "10/10/2023",
      uploader: "J. Doe",
      version: 2,
      history: [
        { id: "hist1", name: "v1 - IEP_2023-2024_Draft.pdf", uploadDate: "09/20/2023", uploader: "S. Smith" },
      ],
    },
    { id: "doc2", name: "Speech_Eval_Report_08-15-23.pdf", uploadDate: "08/18/2023", uploader: "S. Miller" },
    { id: "doc3", name: "OT_Progress_Report_Q1_2024.docx", uploadDate: "10/05/2024", uploader: "D. Lee" },
  ],
  parentCommunications: [
    { id: "comm1", description: "Reviewed IEP goals and progress", type: "Meeting", date: "08/14/2024" },
    { id: "comm2", description: "Shared OT session updates", type: "Email", date: "08/12/2024" },
    { id: "comm3", description: "Discussed speech goals", type: "Phone Call", date: "08/10/2024" },
  ],
  sessionLog: [
      { id: 'sess1', date: '08/15/2024', service: 'Speech Therapy', provider: 'Sarah Miller', intervention: 'Articulation exercises', progress: 'Improved articulation of /r/ sound' },
      { id: 'sess2', date: '08/15/2024', service: 'Occupational Therapy', provider: 'David Lee', intervention: 'Handwriting practice', progress: 'Improved letter formation' },
      { id: 'sess3', date: '08/15/2024', service: 'Physical Therapy', provider: 'Emily Chen', intervention: 'Balance exercises', progress: 'Improved balance by 10%' },
  ]
};
