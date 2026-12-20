import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import type { Book, IssueRecord, Language, Member } from '../types';
import type { Translations } from '../data/translations';
import { getDefaultDueDateISO, isOverdue } from '../data/sampleData';
import { BookCover } from './BookCover';

interface IssueReturnViewProps {
  books: Book[];
  members: Member[];
  issues: IssueRecord[];
  language: Language;
  t: Translations;
  preselectedBookId: string;
  onClearPreselectedBook: () => void;
  onIssueBook: (bookId: string, memberId: string, dueDate: string) => void;
  onReturnBook: (issueId: string) => void;
}

export function IssueReturnView({
  books,
  members,
  issues,
  language,
  t,
  preselectedBookId,
  onClearPreselectedBook,
  onIssueBook,
  onReturnBook,
}: IssueReturnViewProps) {
  const [selectedMemberId, setSelectedMemberId] = useState('');
  const [selectedBookId, setSelectedBookId] = useState('');
  const [dueDate, setDueDate] = useState(() => getDefaultDueDateISO(14));
  const [formError, setFormError] = useState('');

  const availableBooks = books.filter((book) => book.available);

  useEffect(() => {
    if (!preselectedBookId) return;
    const existsAndAvailable = availableBooks.some(
      (b) => b.id === preselectedBookId,
    );
    if (existsAndAvailable) {
      setSelectedBookId(preselectedBookId);
    }
    onClearPreselectedBook();
  }, [preselectedBookId, availableBooks, onClearPreselectedBook]);

  const sortedIssues = issues
    .slice()
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!selectedMemberId || !selectedBookId) {
      setFormError(t.issue.validationSelectBoth);
      return;
    }
    if (!dueDate) {
      setFormError(t.issue.validationDate);
      return;
    }
    setFormError('');
    onIssueBook(selectedBookId, selectedMemberId, dueDate);
    setSelectedBookId('');
    setSelectedMemberId('');
    setDueDate(getDefaultDueDateISO(14));
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-3xl font-semibold tracking-tight text-[#1F2421]">
          {t.issue.heading}
        </h1>
        <p className="mt-1 text-sm text-[#60594E]">{t.issue.subtitle}</p>
      </header>

      {/* Issue a Book Panel */}
      <section className="rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-6">
        <div className="border-b border-[#EFE9DD] pb-4">
          <h2 className="text-xl font-semibold text-[#1F2421]">
            {t.issue.issueCardTitle}
          </h2>
          <p className="mt-1 text-sm text-[#60594E]">{t.issue.issueCardHint}</p>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          {formError && (
            <p
              role="alert"
              className="rounded-md border border-[#A63A2B]/30 bg-[#A63A2B]/8 px-3.5 py-2.5 text-sm text-[#A63A2B]"
            >
              {formError}
            </p>
          )}

          {availableBooks.length === 0 ? (
            <p className="rounded-md bg-[#F7F3EB] px-4 py-3 text-sm text-[#60594E]">
              {t.issue.noAvailableBooks}
            </p>
          ) : (
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-4">
                <label
                  htmlFor="issue-member"
                  className="mb-1.5 block text-xs font-medium text-[#3D4540]"
                >
                  {t.issue.selectMember}
                </label>
                <select
                  id="issue-member"
                  value={selectedMemberId}
                  onChange={(e) => setSelectedMemberId(e.target.value)}
                  className="h-11 w-full rounded-md border border-[#E2D9C8] bg-[#FCFBF7] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
                >
                  <option value="">{t.issue.selectMemberPlaceholder}</option>
                  {members.map((member) => {
                    const labelName =
                      language === 'kn' && member.nameKn
                        ? member.nameKn
                        : member.name;
                    return (
                      <option key={member.id} value={member.id}>
                        {labelName} ({member.memberId})
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="lg:col-span-4">
                <label
                  htmlFor="issue-book"
                  className="mb-1.5 block text-xs font-medium text-[#3D4540]"
                >
                  {t.issue.selectBook}
                </label>
                <select
                  id="issue-book"
                  value={selectedBookId}
                  onChange={(e) => setSelectedBookId(e.target.value)}
                  className="h-11 w-full rounded-md border border-[#E2D9C8] bg-[#FCFBF7] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
                >
                  <option value="">{t.issue.selectBookPlaceholder}</option>
                  {availableBooks.map((book) => {
                    const labelTitle =
                      language === 'kn' && book.titleKn
                        ? book.titleKn
                        : book.title;
                    return (
                      <option key={book.id} value={book.id}>
                        {labelTitle} — {book.code}
                      </option>
                    );
                  })}
                </select>
              </div>

              <div className="lg:col-span-2">
                <label
                  htmlFor="issue-due-date"
                  className="mb-1.5 block text-xs font-medium text-[#3D4540]"
                >
                  {t.issue.dueDateLabel}
                </label>
                <input
                  id="issue-due-date"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="h-11 w-full rounded-md border border-[#E2D9C8] bg-[#FCFBF7] px-3 text-sm text-[#1F2421] tabular-nums focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
                />
              </div>

              <div className="lg:col-span-2">
                <button
                  type="submit"
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#173A2B] px-4 text-sm font-medium text-[#FCFBF7] whitespace-nowrap transition-colors hover:bg-[#1F4E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173A2B]"
                >
                  {t.issue.issueButton}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </button>
              </div>
            </div>
          )}

          <p className="text-xs text-[#60594E]">{t.issue.dueDateHint}</p>
        </form>
      </section>

      {/* Issued Books List */}
      <section className="overflow-hidden rounded-lg border border-[#E2D9C8] bg-[#FFFFFF]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE9DD] px-6 py-4">
          <h2 className="text-xl font-semibold text-[#1F2421]">
            {t.issue.issuedListTitle}
          </h2>
          <p className="text-xs font-medium text-[#60594E] tabular-nums">
            {t.issue.issuedCount(sortedIssues.length)}
          </p>
        </div>

        {sortedIssues.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <p className="font-display text-lg font-semibold text-[#1F2421]">
              {t.issue.emptyLoansTitle}
            </p>
            <p className="mt-1.5 text-sm text-[#60594E]">
              {t.issue.emptyLoansHint}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[740px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2D9C8] bg-[#F7F3EB] text-xs font-medium text-[#60594E]">
                  <th className="py-3 pl-6 pr-3">{t.issue.colBook}</th>
                  <th className="py-3 px-3">{t.issue.colMember}</th>
                  <th className="py-3 px-3">{t.issue.colIssuedOn}</th>
                  <th className="py-3 px-3">{t.issue.colDueDate}</th>
                  <th className="py-3 px-3">{t.issue.colStatus}</th>
                  <th className="py-3 pl-3 pr-6 text-right">
                    {t.issue.colAction}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DD]">
                {sortedIssues.map((record) => {
                  const book = books.find((b) => b.id === record.bookId);
                  const member = members.find((m) => m.id === record.memberId);
                  if (!book || !member) return null;

                  const overdue = isOverdue(record.dueDate);
                  const bookTitle =
                    language === 'kn' && book.titleKn
                      ? book.titleKn
                      : book.title;
                  const memberName =
                    language === 'kn' && member.nameKn
                      ? member.nameKn
                      : member.name;

                  return (
                    <tr
                      key={record.id}
                      className="transition-colors hover:bg-[#FCFBF7]"
                    >
                      <td className="py-3.5 pl-6 pr-3">
                        <div className="flex items-center gap-3">
                          <BookCover
                            book={book}
                            language={language}
                            size="thumb"
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-[#1F2421]">
                              {bookTitle}
                            </p>
                            <p className="text-xs text-[#60594E] tabular-nums">
                              {book.code}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-medium text-[#1F2421]">
                          {memberName}
                        </p>
                        <p className="text-xs text-[#60594E] tabular-nums">
                          {member.memberId} · {member.contact}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 text-xs text-[#60594E] tabular-nums whitespace-nowrap">
                        {record.issueDate}
                      </td>
                      <td
                        className={`py-3.5 px-3 text-xs font-medium tabular-nums whitespace-nowrap ${
                          overdue ? 'text-[#A63A2B]' : 'text-[#1F2421]'
                        }`}
                      >
                        {record.dueDate}
                      </td>
                      <td className="py-3.5 px-3 whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            overdue ? 'text-[#A63A2B]' : 'text-[#6F5139]'
                          }`}
                        >
                          {overdue
                            ? t.issue.statusOverdue
                            : t.issue.statusOnLoan}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 pr-6 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onReturnBook(record.id)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[#E2D9C8] bg-[#FCFBF7] px-3 py-1.5 text-xs font-medium text-[#173A2B] whitespace-nowrap transition-colors hover:border-[#173A2B] hover:bg-[#173A2B] hover:text-[#FCFBF7] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173A2B]"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                          {t.issue.returnButton}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
