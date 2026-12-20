export type Language = 'en' | 'kn';

export type PageId = 'dashboard' | 'catalogue' | 'issue' | 'members';

export type BookCategory =
  | 'Kannada Literature'
  | 'English Classics'
  | 'Agriculture & Rural Life'
  | 'History & Heritage'
  | 'Science & Education'
  | 'Children & Stories';

export type CoverVariant =
  | 'literature'
  | 'agriculture'
  | 'history'
  | 'science'
  | 'children'
  | 'classics';

export interface Book {
  id: string;
  code: string;
  title: string;
  titleKn?: string;
  author: string;
  authorKn?: string;
  category: BookCategory;
  year: number;
  languageTag: 'Kannada' | 'English';
  cover: CoverVariant;
  available: boolean;
}

export interface Member {
  id: string;
  memberId: string;
  name: string;
  nameKn?: string;
  contact: string;
  village?: string;
  joinedDate: string;
}

export interface IssueRecord {
  id: string;
  bookId: string;
  memberId: string;
  issueDate: string;
  dueDate: string;
}

export interface ToastMessage {
  id: string;
  text: string;
  tone: 'success' | 'info' | 'error';
}
