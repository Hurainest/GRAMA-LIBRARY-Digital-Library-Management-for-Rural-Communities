/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import type {
  Book,
  IssueRecord,
  Language,
  Member,
  PageId,
  ToastMessage,
} from './types';
import {
  INITIAL_BOOKS,
  INITIAL_ISSUES,
  INITIAL_MEMBERS,
  getTodayISO,
} from './data/sampleData';
import { TRANSLATIONS } from './data/translations';
import {
  loadBooks,
  loadIssues,
  loadLanguage,
  loadMembers,
  saveBooks,
  saveIssues,
  saveLanguage,
  saveMembers,
} from './utils/storage';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { CatalogueView } from './components/CatalogueView';
import { IssueReturnView } from './components/IssueReturnView';
import { MembersView } from './components/MembersView';

export default function App() {
  const [language, setLanguage] = useState<Language>(() => loadLanguage());
  const [activePage, setActivePage] = useState<PageId>('dashboard');
  const [mobileOpen, setMobileOpen] = useState(false);

  const [books, setBooks] = useState<Book[]>(() => loadBooks(INITIAL_BOOKS));
  const [members, setMembers] = useState<Member[]>(() =>
    loadMembers(INITIAL_MEMBERS),
  );
  const [issues, setIssues] = useState<IssueRecord[]>(() =>
    loadIssues(INITIAL_ISSUES),
  );
  const [preselectedBookId, setPreselectedBookId] = useState('');
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const t = TRANSLATIONS[language];

  // Sync HTML lang attribute for optimal Kannada font rendering
  useEffect(() => {
    document.documentElement.lang = language;
    saveLanguage(language);
  }, [language]);

  useEffect(() => {
    saveBooks(books);
  }, [books]);

  useEffect(() => {
    saveMembers(members);
  }, [members]);

  useEffect(() => {
    saveIssues(issues);
  }, [issues]);

  // Auto-dismiss feedback toast after 3.5 seconds
  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const showToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'success') => {
      setToast({ id: String(Date.now()), text, tone });
    },
    [],
  );

  function handleAddBook(newBookData: Omit<Book, 'id' | 'available'>) {
    const newBook: Book = {
      ...newBookData,
      id: `bk-${Date.now()}`,
      available: true,
    };
    setBooks((prev) => [newBook, ...prev]);
    const displayTitle =
      language === 'kn' && newBook.titleKn ? newBook.titleKn : newBook.title;
    showToast(t.catalogue.bookAddedToast(displayTitle));
  }

  function handleAddMember(newMemberData: Omit<Member, 'id' | 'joinedDate'>) {
    const newMember: Member = {
      ...newMemberData,
      id: `mem-${Date.now()}`,
      joinedDate: getTodayISO(),
    };
    setMembers((prev) => [...prev, newMember]);
    const displayName =
      language === 'kn' && newMember.nameKn
        ? newMember.nameKn
        : newMember.name;
    showToast(t.members.memberAddedToast(displayName));
  }

  function handleIssueBook(bookId: string, memberId: string, dueDate: string) {
    const book = books.find((b) => b.id === bookId);
    const member = members.find((m) => m.id === memberId);
    if (!book || !member || !book.available) return;

    const newIssue: IssueRecord = {
      id: `iss-${Date.now()}`,
      bookId,
      memberId,
      issueDate: getTodayISO(),
      dueDate,
    };

    setIssues((prev) => [newIssue, ...prev]);
    setBooks((prev) =>
      prev.map((item) =>
        item.id === bookId ? { ...item, available: false } : item,
      ),
    );

    const bookTitle =
      language === 'kn' && book.titleKn ? book.titleKn : book.title;
    const memberName =
      language === 'kn' && member.nameKn ? member.nameKn : member.name;
    showToast(t.issue.issuedToast(bookTitle, memberName));
  }

  function handleReturnBook(issueId: string) {
    const record = issues.find((iss) => iss.id === issueId);
    if (!record) return;
    const book = books.find((b) => b.id === record.bookId);

    setIssues((prev) => prev.filter((item) => item.id !== issueId));
    setBooks((prev) =>
      prev.map((item) =>
        item.id === record.bookId ? { ...item, available: true } : item,
      ),
    );

    if (book) {
      const bookTitle =
        language === 'kn' && book.titleKn ? book.titleKn : book.title;
      showToast(t.issue.returnedToast(bookTitle));
    }
  }

  function handleQuickIssueFromCatalogue(bookId: string) {
    setPreselectedBookId(bookId);
    setActivePage('issue');
  }

  const clearPreselectedBook = useCallback(() => {
    setPreselectedBookId('');
  }, []);

  return (
    <div className="min-h-screen bg-[#F7F3EB] text-[#1F2421]">
      <Sidebar
        activePage={activePage}
        language={language}
        t={t}
        mobileOpen={mobileOpen}
        onSelectPage={setActivePage}
        onChangeLanguage={setLanguage}
        onToggleMobile={setMobileOpen}
      />

      <main className="lg:pl-64">
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-10 lg:py-9">
          {activePage === 'dashboard' && (
            <DashboardView
              books={books}
              members={members}
              issues={issues}
              language={language}
              t={t}
              onNavigate={setActivePage}
            />
          )}

          {activePage === 'catalogue' && (
            <CatalogueView
              books={books}
              language={language}
              t={t}
              onAddBook={handleAddBook}
              onQuickIssue={handleQuickIssueFromCatalogue}
            />
          )}

          {activePage === 'issue' && (
            <IssueReturnView
              books={books}
              members={members}
              issues={issues}
              language={language}
              t={t}
              preselectedBookId={preselectedBookId}
              onClearPreselectedBook={clearPreselectedBook}
              onIssueBook={handleIssueBook}
              onReturnBook={handleReturnBook}
            />
          )}

          {activePage === 'members' && (
            <MembersView
              members={members}
              books={books}
              issues={issues}
              language={language}
              t={t}
              onAddMember={handleAddMember}
            />
          )}
        </div>
      </main>

      {/* Brief Confirmation Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-modal-settle fixed right-4 bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-lg border border-[#173A2B]/20 bg-[#173A2B] px-4 py-3 text-sm text-[#FCFBF7] shadow-lg"
        >
          <Check className="h-4 w-4 shrink-0 text-[#C8DFD1]" />
          <span className="flex-1 leading-snug">{toast.text}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label={t.common.close}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded text-[#C8DFD1] hover:bg-white/10 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
