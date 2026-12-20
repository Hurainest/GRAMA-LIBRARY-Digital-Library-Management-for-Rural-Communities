import { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  BookOpen,
  Users,
} from 'lucide-react';
import type { Book, IssueRecord, Language, Member, PageId } from '../types';
import type { Translations } from '../data/translations';
import { BOOK_CATEGORIES, isOverdue } from '../data/sampleData';

interface DashboardViewProps {
  books: Book[];
  members: Member[];
  issues: IssueRecord[];
  language: Language;
  t: Translations;
  onNavigate: (page: PageId) => void;
}

const BANNER_IMAGE = '/src/assets/images/library_banner_1797755785515.jpg';

export function DashboardView({
  books,
  members,
  issues,
  language,
  t,
  onNavigate,
}: DashboardViewProps) {
  const [bannerError, setBannerError] = useState(false);

  const totalBooks = books.length;
  const issuedBooks = books.filter((b) => !b.available).length;
  const availableBooks = totalBooks - issuedBooks;
  const registeredMembers = members.length;
  const availablePercent =
    totalBooks > 0 ? Math.round((availableBooks / totalBooks) * 100) : 0;

  const categoryBreakdown = BOOK_CATEGORIES.map((category) => {
    const inCategory = books.filter((b) => b.category === category);
    const available = inCategory.filter((b) => b.available).length;
    const issued = inCategory.length - available;
    return {
      category,
      label: t.categories[category],
      total: inCategory.length,
      available,
      issued,
    };
  }).filter((item) => item.total > 0);

  const maxCategoryTotal = Math.max(
    1,
    ...categoryBreakdown.map((item) => item.total),
  );

  const activeLoans = issues
    .slice()
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 5);

  const stats = [
    {
      label: t.dashboard.totalBooks,
      value: totalBooks,
      note: t.dashboard.booksLabel,
      tone: 'text-[#1F2421]',
    },
    {
      label: t.dashboard.registeredMembers,
      value: registeredMembers,
      note: t.dashboard.membersLabel,
      tone: 'text-[#1F2421]',
    },
    {
      label: t.dashboard.issuedBooks,
      value: issuedBooks,
      note: t.dashboard.onLoanNote,
      tone: 'text-[#6F5139]',
    },
    {
      label: t.dashboard.availableBooks,
      value: availableBooks,
      note: t.dashboard.readyToBorrow,
      tone: 'text-[#173A2B]',
    },
  ];

  return (
    <div className="space-y-8">
      {/* Editorial Library Hero Banner */}
      <section className="relative overflow-hidden rounded-xl border border-[#E2D9C8] bg-[#173A2B]">
        {!bannerError ? (
          <img
            src={BANNER_IMAGE}
            alt="Quiet rural community library reading room in Karnataka"
            referrerPolicy="no-referrer"
            onError={() => setBannerError(true)}
            className="h-56 w-full object-cover object-center sm:h-64"
          />
        ) : (
          <div className="h-56 w-full bg-[#173A2B] sm:h-64" />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#10261D]/90 via-[#10261D]/55 to-[#10261D]/20"
        />
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
          <p className="text-xs font-medium text-[#E5EFE9]/90">
            {t.locationLabel}
          </p>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
            <h1 className="text-3xl font-semibold tracking-tight text-[#FCFBF7] sm:text-4xl">
              {t.appName}
            </h1>
            <span className="font-[var(--font-kannada)] text-xl font-medium text-[#E8DFD3] sm:text-2xl">
              {t.appNameKn}
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#EFE9DD]/95 sm:text-[15px]">
            {t.dashboard.heroCaption}
          </p>
        </div>
      </section>

      {/* Primary KPI Strip */}
      <section
        aria-label={t.dashboard.heading}
        className="grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-5"
          >
            <p className="text-xs font-medium text-[#60594E]">{stat.label}</p>
            <p
              className={`mt-2.5 text-3xl font-semibold tracking-tight tabular-nums ${stat.tone}`}
            >
              {stat.value}
            </p>
            <p className="mt-1.5 text-xs text-[#60594E]">{stat.note}</p>
          </div>
        ))}
      </section>

      {/* Main Two-Column Summary */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* Category Bar Chart */}
        <div className="rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-6 xl:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFE9DD] pb-4">
            <div>
              <h2 className="text-xl font-semibold text-[#1F2421]">
                {t.dashboard.collectionSummary}
              </h2>
              <p className="mt-1 text-sm text-[#60594E]">
                {t.dashboard.collectionSummaryHint}
              </p>
            </div>
            <p className="text-sm font-medium text-[#173A2B] tabular-nums">
              {availablePercent}% {t.dashboard.availabilityRatio}
            </p>
          </div>

          {/* Inline Legend */}
          <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-[#60594E]">
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-[2px] bg-[#173A2B]"
              />
              {t.catalogue.available} ({availableBooks})
            </span>
            <span className="inline-flex items-center gap-2">
              <span
                aria-hidden="true"
                className="h-2.5 w-2.5 rounded-[2px] bg-[#A07B5B]"
              />
              {t.catalogue.issued} ({issuedBooks})
            </span>
          </div>

          {/* Stacked Horizontal Bars */}
          <div className="mt-5 space-y-4">
            {categoryBreakdown.map((item) => {
              const availWidth = (item.available / maxCategoryTotal) * 100;
              const issuedWidth = (item.issued / maxCategoryTotal) * 100;
              return (
                <div key={item.category}>
                  <div className="mb-1.5 flex items-baseline justify-between gap-3 text-sm">
                    <span className="truncate font-medium text-[#1F2421]">
                      {item.label}
                    </span>
                    <span className="shrink-0 text-xs text-[#60594E] tabular-nums">
                      {item.available} {t.catalogue.available.toLowerCase()} ·{' '}
                      {item.issued} {t.catalogue.issued.toLowerCase()}
                    </span>
                  </div>
                  <div
                    className="flex h-3 w-full overflow-hidden rounded-[3px] bg-[#EFE9DD]"
                    role="img"
                    aria-label={`${item.label}: ${item.available} available, ${item.issued} issued`}
                  >
                    <div
                      style={{ width: `${availWidth}%` }}
                      className="h-full bg-[#173A2B] transition-all duration-300"
                    />
                    <div
                      style={{ width: `${issuedWidth}%` }}
                      className="h-full bg-[#A07B5B] transition-all duration-300"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Quick Navigation + Active Loans */}
        <div className="space-y-6 xl:col-span-5">
          <div className="rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-6">
            <h2 className="text-xl font-semibold text-[#1F2421]">
              {t.dashboard.quickActions}
            </h2>
            <div className="mt-4 divide-y divide-[#EFE9DD]">
              {[
                {
                  page: 'catalogue' as PageId,
                  icon: BookOpen,
                  title: t.dashboard.quickCatalogue,
                  desc: t.dashboard.quickCatalogueDesc,
                },
                {
                  page: 'issue' as PageId,
                  icon: ArrowLeftRight,
                  title: t.dashboard.quickIssue,
                  desc: t.dashboard.quickIssueDesc,
                },
                {
                  page: 'members' as PageId,
                  icon: Users,
                  title: t.dashboard.quickMembers,
                  desc: t.dashboard.quickMembersDesc,
                },
              ].map(({ page, icon: Icon, title, desc }) => (
                <button
                  key={page}
                  type="button"
                  onClick={() => onNavigate(page)}
                  className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors first:pt-1 last:pb-1 hover:text-[#173A2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173A2B]"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F2ECE1] text-[#173A2B] transition-colors group-hover:bg-[#173A2B] group-hover:text-[#FCFBF7]">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#1F2421] group-hover:text-[#173A2B]">
                        {title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-[#60594E]">
                        {desc}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[#8B6A4F] transition-transform group-hover:translate-x-0.5 group-hover:text-[#173A2B]" />
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-6">
            <div className="flex items-center justify-between gap-3 border-b border-[#EFE9DD] pb-3">
              <h2 className="text-lg font-semibold text-[#1F2421]">
                {t.dashboard.recentLoans}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('issue')}
                className="text-xs font-medium text-[#173A2B] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
              >
                {t.dashboard.viewAllLoans}
              </button>
            </div>

            {activeLoans.length === 0 ? (
              <p className="py-6 text-sm text-[#60594E]">
                {t.dashboard.noActiveLoans}
              </p>
            ) : (
              <ul className="divide-y divide-[#EFE9DD]">
                {activeLoans.map((loan) => {
                  const book = books.find((b) => b.id === loan.bookId);
                  const member = members.find((m) => m.id === loan.memberId);
                  if (!book || !member) return null;
                  const overdue = isOverdue(loan.dueDate);
                  const bookTitle =
                    language === 'kn' && book.titleKn
                      ? book.titleKn
                      : book.title;
                  const memberName =
                    language === 'kn' && member.nameKn
                      ? member.nameKn
                      : member.name;

                  return (
                    <li
                      key={loan.id}
                      className="flex items-center justify-between gap-4 py-3"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#1F2421]">
                          {bookTitle}
                        </p>
                        <p className="mt-0.5 truncate text-xs text-[#60594E]">
                          {memberName} · {member.memberId}
                        </p>
                      </div>
                      <div className="shrink-0 text-right">
                        <p
                          className={`text-xs font-medium ${
                            overdue ? 'text-[#A63A2B]' : 'text-[#6F5139]'
                          }`}
                        >
                          {overdue
                            ? t.dashboard.overdueLabel
                            : t.dashboard.onTimeLabel}
                        </p>
                        <p className="mt-0.5 text-xs text-[#60594E] tabular-nums">
                          {t.dashboard.duePrefix} {loan.dueDate}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
