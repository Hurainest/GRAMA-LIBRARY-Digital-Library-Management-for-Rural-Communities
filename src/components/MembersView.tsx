import { useState, type FormEvent } from 'react';
import { Plus, Search } from 'lucide-react';
import type { Book, IssueRecord, Language, Member } from '../types';
import type { Translations } from '../data/translations';
import { Modal } from './Modal';

interface MembersViewProps {
  members: Member[];
  books: Book[];
  issues: IssueRecord[];
  language: Language;
  t: Translations;
  onAddMember: (member: Omit<Member, 'id' | 'joinedDate'>) => void;
}

function suggestNextMemberId(members: Member[]): string {
  const maxNum = members.reduce((max, member) => {
    const match = member.memberId.match(/(\d+)$/);
    if (!match) return max;
    const num = Number.parseInt(match[1], 10);
    return Number.isFinite(num) && num > max ? num : max;
  }, 0);
  return `GL-${String(maxNum + 1).padStart(3, '0')}`;
}

export function MembersView({
  members,
  books,
  issues,
  language,
  t,
  onAddMember,
}: MembersViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [name, setName] = useState('');
  const [nameKn, setNameKn] = useState('');
  const [memberId, setMemberId] = useState('');
  const [contact, setContact] = useState('');
  const [village, setVillage] = useState('');
  const [formError, setFormError] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredMembers = members.filter((member) => {
    if (!normalizedQuery) return true;
    return (
      member.name.toLowerCase().includes(normalizedQuery) ||
      (member.nameKn ?? '').toLowerCase().includes(normalizedQuery) ||
      member.memberId.toLowerCase().includes(normalizedQuery) ||
      member.contact.toLowerCase().includes(normalizedQuery) ||
      (member.village ?? '').toLowerCase().includes(normalizedQuery)
    );
  });

  function handleOpenAdd() {
    setName('');
    setNameKn('');
    setMemberId(suggestNextMemberId(members));
    setContact('');
    setVillage('');
    setFormError('');
    setIsAddOpen(true);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const cleanName = name.trim();
    const cleanId = memberId.trim().toUpperCase();
    const cleanContact = contact.trim();

    if (!cleanName || !cleanId || !cleanContact) {
      setFormError(t.members.validationRequired);
      return;
    }

    const exists = members.some(
      (m) => m.memberId.toUpperCase() === cleanId,
    );
    if (exists) {
      setFormError(t.members.validationDuplicateId);
      return;
    }

    onAddMember({
      name: cleanName,
      nameKn: nameKn.trim() || undefined,
      memberId: cleanId,
      contact: cleanContact,
      village: village.trim() || undefined,
    });

    setIsAddOpen(false);
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1F2421]">
            {t.members.heading}
          </h1>
          <p className="mt-1 text-sm text-[#60594E]">{t.members.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 self-start rounded-md bg-[#173A2B] px-4 py-2 text-sm font-medium text-[#FCFBF7] whitespace-nowrap transition-colors hover:bg-[#1F4E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173A2B] sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          {t.members.addMember}
        </button>
      </header>

      {/* Search Bar */}
      <section className="flex flex-col gap-3 rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="relative flex-1 sm:max-w-md">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60594E]"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.members.searchPlaceholder}
            aria-label={t.members.searchPlaceholder}
            className="h-11 w-full rounded-md border border-[#E2D9C8] bg-[#FCFBF7] pr-4 pl-10 text-sm text-[#1F2421] placeholder:text-[#7A7265] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
          />
        </div>
        <p className="text-xs text-[#60594E] tabular-nums whitespace-nowrap">
          {t.members.totalCount(members.length)}
        </p>
      </section>

      {/* Members Table */}
      {filteredMembers.length === 0 ? (
        <section className="rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] px-6 py-14 text-center">
          <p className="font-display text-xl font-semibold text-[#1F2421]">
            {t.members.emptyTitle}
          </p>
          <p className="mt-2 text-sm text-[#60594E]">{t.members.emptyHint}</p>
          <button
            type="button"
            onClick={() => setSearchQuery('')}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-md border border-[#E2D9C8] bg-[#FCFBF7] px-4 py-2 text-sm font-medium text-[#173A2B] transition-colors hover:bg-[#F2ECE1]"
          >
            {t.members.clearSearch}
          </button>
        </section>
      ) : (
        <section className="overflow-hidden rounded-lg border border-[#E2D9C8] bg-[#FFFFFF]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2D9C8] bg-[#F7F3EB] text-xs font-medium text-[#60594E]">
                  <th className="py-3 pl-6 pr-3">{t.members.colId}</th>
                  <th className="py-3 px-3">{t.members.colName}</th>
                  <th className="py-3 px-3">{t.members.colContact}</th>
                  <th className="py-3 px-3 text-right">
                    {t.members.colBorrowed}
                  </th>
                  <th className="py-3 pl-3 pr-6">
                    {t.members.colCurrentBooks}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DD]">
                {filteredMembers.map((member) => {
                  const activeIssues = issues.filter(
                    (iss) => iss.memberId === member.id,
                  );
                  const borrowedTitles = activeIssues
                    .map((iss) => {
                      const book = books.find((b) => b.id === iss.bookId);
                      if (!book) return null;
                      return language === 'kn' && book.titleKn
                        ? book.titleKn
                        : book.title;
                    })
                    .filter((title): title is string => Boolean(title));

                  const primaryName =
                    language === 'kn' && member.nameKn
                      ? member.nameKn
                      : member.name;
                  const secondaryName =
                    language === 'kn' ? member.name : member.nameKn;

                  return (
                    <tr
                      key={member.id}
                      className="transition-colors hover:bg-[#FCFBF7]"
                    >
                      <td className="py-3.5 pl-6 pr-3 text-xs font-medium text-[#173A2B] tabular-nums whitespace-nowrap">
                        {member.memberId}
                      </td>
                      <td className="py-3.5 px-3">
                        <p className="font-medium text-[#1F2421]">
                          {primaryName}
                        </p>
                        <p className="mt-0.5 text-xs text-[#60594E]">
                          {[secondaryName, member.village]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </td>
                      <td className="py-3.5 px-3 text-[#3D4540] tabular-nums whitespace-nowrap">
                        {member.contact}
                      </td>
                      <td className="py-3.5 px-3 text-right tabular-nums whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            activeIssues.length > 0
                              ? 'text-[#6F5139]'
                              : 'text-[#60594E]'
                          }`}
                        >
                          {activeIssues.length}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 pr-6 text-xs text-[#3D4540]">
                        {borrowedTitles.length > 0 ? (
                          <span>{borrowedTitles.join(', ')}</span>
                        ) : (
                          <span className="text-[#7A7265]">
                            {t.members.noBorrowedBooks}
                          </span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Add Member Modal */}
      <Modal
        open={isAddOpen}
        title={t.members.modalTitle}
        closeLabel={t.common.close}
        onClose={() => setIsAddOpen(false)}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {formError && (
            <p
              role="alert"
              className="rounded-md border border-[#A63A2B]/30 bg-[#A63A2B]/8 px-3.5 py-2.5 text-sm text-[#A63A2B]"
            >
              {formError}
            </p>
          )}

          <div>
            <label
              htmlFor="member-name"
              className="mb-1.5 block text-xs font-medium text-[#3D4540]"
            >
              {t.members.fieldName} *
            </label>
            <input
              id="member-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
              required
            />
          </div>

          <div>
            <label
              htmlFor="member-name-kn"
              className="mb-1.5 block text-xs font-medium text-[#3D4540]"
            >
              {t.members.fieldNameKn}{' '}
              <span className="font-normal text-[#60594E]">
                ({t.catalogue.optionalHint})
              </span>
            </label>
            <input
              id="member-name-kn"
              type="text"
              value={nameKn}
              onChange={(e) => setNameKn(e.target.value)}
              className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="member-id"
                className="mb-1.5 block text-xs font-medium text-[#3D4540]"
              >
                {t.members.fieldMemberId} *
              </label>
              <input
                id="member-id"
                type="text"
                value={memberId}
                onChange={(e) => setMemberId(e.target.value)}
                className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] tabular-nums focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
                required
              />
            </div>

            <div>
              <label
                htmlFor="member-contact"
                className="mb-1.5 block text-xs font-medium text-[#3D4540]"
              >
                {t.members.fieldContact} *
              </label>
              <input
                id="member-contact"
                type="tel"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                placeholder="98450 00000"
                className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] tabular-nums focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
                required
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="member-village"
              className="mb-1.5 block text-xs font-medium text-[#3D4540]"
            >
              {t.members.fieldVillage}{' '}
              <span className="font-normal text-[#60594E]">
                ({t.catalogue.optionalHint})
              </span>
            </label>
            <input
              id="member-village"
              type="text"
              value={village}
              onChange={(e) => setVillage(e.target.value)}
              className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
            />
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-[#EFE9DD] pt-4">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="min-h-[40px] rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#3D4540] transition-colors hover:bg-[#F2ECE1]"
            >
              {t.members.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-md bg-[#173A2B] px-5 py-2 text-sm font-medium text-[#FCFBF7] transition-colors hover:bg-[#1F4E3A]"
            >
              {t.members.saveMember}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
