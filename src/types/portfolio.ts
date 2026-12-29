export interface ProfileData {
  fullName: string;
  studentId: string;
  major: string;
  className: string;
  email: string;
  hobbies: string;
  introSummary: string;
  learningGoals: string;
  careerDirection: string;
  portfolioPurpose: string[];
  photoName?: string;
  photoUpdatedAt?: string;
}

export interface PdfAttachmentMeta {
  fileName: string;
  fileSize: number;
  pageCount?: number;
  uploadedAt: string;
}

export interface ImageAttachmentMeta {
  id: string;
  fileName: string;
  fileSize: number;
  caption: string;
  uploadedAt: string;
}

export interface ExternalLinkItem {
  id: string;
  title: string;
  url: string;
  kind: 'video' | 'drive' | 'website' | 'other';
  note?: string;
}

export interface AssignmentData {
  id: number;
  code: string;
  sectionCode: string;
  moduleTitle: string;
  title: string;
  promptRequirement: string;
  checklistHint: string[];
  objective: string;
  processSummary: string;
  pdfMeta: PdfAttachmentMeta | null;
  images: ImageAttachmentMeta[];
  links: ExternalLinkItem[];
  updatedAt?: string;
}

export interface ReflectionData {
  experienceAndFeelings: string;
  keySkillsLearned: string;
  highlightsAndChallenges: string;
  nextSteps: string;
}

export interface PortfolioState {
  profile: ProfileData;
  assignments: AssignmentData[];
  reflection: ReflectionData;
  lastSavedAt: string;
}

export interface RubricTier {
  id: string;
  label: string;
  scoreRange: string;
  description: string;
}

export interface ProcessStep {
  stepNumber: number;
  title: string;
  lead: string;
  bullets: string[];
}
