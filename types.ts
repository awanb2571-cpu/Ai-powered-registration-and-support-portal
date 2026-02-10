
export enum Language {
  EN = 'en',
  UR = 'ur'
}

export interface UserRegistration {
  id: string;
  fullName: string;
  cnic: string;
  email: string;
  phone: string;
  address: string;
  program: string;
  issueDate: string;
}

export interface FAQ {
  id: string;
  question: { en: string; ur: string };
  answer: { en: string; ur: string };
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export enum ProgramType {
  WEB_DEVELOPMENT = 'Web Development',
  APP_DEVELOPMENT = 'App Development',
  AI_CHATBOTS = 'AI & Chatbots',
  GRAPHIC_DESIGN = 'Graphic Design',
  VIDEO_EDITING = 'Video Editing'
}
