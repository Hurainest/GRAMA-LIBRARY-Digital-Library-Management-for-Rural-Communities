import type { Book, IssueRecord, Language, Member } from '../types';

const STORAGE_KEYS = {
  books: 'grama_library_books_v1',
  members: 'grama_library_members_v1',
  issues: 'grama_library_issues_v1',
  language: 'grama_library_lang_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or privacy-mode errors in prototype
  }
}

export function loadBooks(defaultBooks: Book[]): Book[] {
  const data = readJson<Book[]>(STORAGE_KEYS.books, defaultBooks);
  return Array.isArray(data) && data.length > 0 ? data : defaultBooks;
}

export function saveBooks(books: Book[]): void {
  writeJson(STORAGE_KEYS.books, books);
}

export function loadMembers(defaultMembers: Member[]): Member[] {
  const data = readJson<Member[]>(STORAGE_KEYS.members, defaultMembers);
  return Array.isArray(data) && data.length > 0 ? data : defaultMembers;
}

export function saveMembers(members: Member[]): void {
  writeJson(STORAGE_KEYS.members, members);
}

export function loadIssues(defaultIssues: IssueRecord[]): IssueRecord[] {
  const data = readJson<IssueRecord[]>(STORAGE_KEYS.issues, defaultIssues);
  return Array.isArray(data) ? data : defaultIssues;
}

export function saveIssues(issues: IssueRecord[]): void {
  writeJson(STORAGE_KEYS.issues, issues);
}

export function loadLanguage(): Language {
  const lang = readJson<string>(STORAGE_KEYS.language, 'en');
  return lang === 'kn' ? 'kn' : 'en';
}

export function saveLanguage(language: Language): void {
  writeJson(STORAGE_KEYS.language, language);
}
