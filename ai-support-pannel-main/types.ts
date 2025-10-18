export interface UserData {
  fullName: string;
  cnic: string;
  email: string;
  phone: string;
  address: string;
  program: string;
}

export interface ChatMessage {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  type?: 'text' | 'faq-options';
  options?: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Project {
  title: string;
  description: string;
  imageUrl: string;
  liveUrl: string;
  githubUrl: string;
  tags: string[];
}