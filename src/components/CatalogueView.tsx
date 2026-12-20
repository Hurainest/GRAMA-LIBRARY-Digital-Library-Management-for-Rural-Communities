import { useState, type FormEvent } from 'react';
import { LayoutGrid, List, Plus, Search } from 'lucide-react';
import type { Book, BookCategory, CoverVariant, Language } from '../types';
import type { Translations } from '../data/translations';
import { BOOK_CATEGORIES } from '../data/sampleData';
import { BookCover } from './BookCover';
import { Modal } from './Modal';

interface CatalogueViewProps {
  books: Book[];
  language: Language;
  t: Translations;
  onAddBook: (book: Omit<Book, 'id' | 'available'>) => void;
  onQuickIssue: (bookId: string) => void;
}

function getCoverForCategory(category: BookCategory): CoverVariant {
  switch (category) {
    case 'Kannada Literature':
      return 'literature';
    case 'Agriculture & Rural Life':
      return 'agriculture';
    case 'History & Heritage':
      return 'history';
    case 'Science & Education':
      return 'science';
    case 'English Classics':
      return 'classics';
    case 'Children & Stories':
      return 'children';
  }
}

export function CatalogueView({
  books,
  language,
  t,
  onAddBook,
  onQuickIssue,
}: CatalogueViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<
    BookCategory | 'ALL'
  >('ALL');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // Add Book form state
  const [titleEn, setTitleEn] = useState('');
  const [titleKn, setTitleKn] = useState('');
  const [authorEn, setAuthorEn] = useState('');
  const [authorKn, setAuthorKn] = useState('');
  const [category, setCategory] = useState<BookCategory>('Kannada Literature');
  const [year, setYear] = useState(String(new Date().getFullYear()));
  const [languageTag, setLanguageTag] = useState<'Kannada' | 'English'>(
    'Kannada',
  );
  const [formError, setFormError] = useState('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      selectedCategory === 'ALL' || book.category === selectedCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;
    return (
      book.title.toLowerCase().includes(normalizedQuery) ||
      (book.titleKn ?? '').toLowerCase().includes(normalizedQuery) ||
      book.author.toLowerCase().includes(normalizedQuery) ||
      (book.authorKn ?? '').toLowerCase().includes(normalizedQuery) ||
      book.code.toLowerCase().includes(normalizedQuery)
    );
  });

  function resetForm() {
    setTitleEn('');
    setTitleKn('');
    setAuthorEn('');
    setAuthorKn('');
    setCategory('Kannada Literature');
    setYear(String(new Date().getFullYear()));
    setLanguageTag('Kannada');
    setFormError('');
  }

  function handleOpenAdd() {
    resetForm();
    setIsAddOpen(true);
  }

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const cleanTitle = titleEn.trim();
    const cleanAuthor = authorEn.trim();
    if (!cleanTitle || !cleanAuthor) {
      setFormError(t.catalogue.validationRequired);
      return;
    }

    const parsedYear = Number.parseInt(year, 10);
    const validYear =
      Number.isFinite(parsedYear) && parsedYear >= 1800 && parsedYear <= 2100
        ? parsedYear
        : new Date().getFullYear();

    const nextNum = String(books.length + 1).padStart(2, '0');
    const prefix = languageTag === 'Kannada' ? 'GL-K' : 'GL-E';

    onAddBook({
      code: `${prefix}${nextNum}`,
      title: cleanTitle,
      titleKn: titleKn.trim() || undefined,
      author: cleanAuthor,
      authorKn: authorKn.trim() || undefined,
      category,
      year: validYear,
      languageTag,
      cover: getCoverForCategory(category),
    });

    setIsAddOpen(false);
    resetForm();
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-[#1F2421]">
            {t.catalogue.heading}
          </h1>
          <p className="mt-1 text-sm text-[#60594E]">{t.catalogue.subtitle}</p>
        </div>

        <button
          type="button"
          onClick={handleOpenAdd}
          className="inline-flex min-h-[42px] shrink-0 items-center justify-center gap-2 self-start rounded-md bg-[#173A2B] px-4 py-2 text-sm font-medium text-[#FCFBF7] whitespace-nowrap transition-colors hover:bg-[#1F4E3A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#173A2B] sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          {t.catalogue.addBook}
        </button>
      </header>

      {/* Search & Controls */}
      <section className="space-y-4 rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-md">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#60594E]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.catalogue.searchPlaceholder}
              aria-label={t.catalogue.searchPlaceholder}
              className="h-11 w-full rounded-md border border-[#E2D9C8] bg-[#FCFBF7] pr-4 pl-10 text-sm text-[#1F2421] placeholder:text-[#7A7265] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
            />
          </div>

          <div className="flex items-center justify-between gap-4 sm:justify-end">
            <p className="text-xs text-[#60594E] tabular-nums whitespace-nowrap">
              {t.catalogue.resultsCount(filteredBooks.length, books.length)}
            </p>

            {/* Segmented Layout Toggle */}
            <div
              role="group"
              aria-label="Layout view"
              className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#EFE9DD] p-1"
            >
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                aria-pressed={viewMode === 'cards'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'cards'
                    ? 'bg-[#FFFFFF] text-[#173A2B] shadow-sm'
                    : 'text-[#60594E] hover:text-[#1F2421]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
                {t.catalogue.cardsView}
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                aria-pressed={viewMode === 'table'}
                className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  viewMode === 'table'
                    ? 'bg-[#FFFFFF] text-[#173A2B] shadow-sm'
                    : 'text-[#60594E] hover:text-[#1F2421]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
                {t.catalogue.tableView}
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Category Filter Buttons */}
        <div
          role="group"
          aria-label={t.catalogue.colCategory}
          className="flex flex-wrap gap-1.5 border-t border-[#EFE9DD] pt-3.5"
        >
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
              selectedCategory === 'ALL'
                ? 'bg-[#173A2B] text-[#FCFBF7]'
                : 'bg-[#F2ECE1] text-[#3D4540] hover:bg-[#E8DFD3]'
            }`}
          >
            {t.catalogue.allCategories}
          </button>
          {BOOK_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#173A2B] text-[#FCFBF7]'
                  : 'bg-[#F2ECE1] text-[#3D4540] hover:bg-[#E8DFD3]'
              }`}
            >
              {t.categories[cat]}
            </button>
          ))}
        </div>
      </section>

      {/* Results Area */}
      {filteredBooks.length === 0 ? (
        <section className="rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] px-6 py-14 text-center">
          <p className="font-display text-xl font-semibold text-[#1F2421]">
            {t.catalogue.emptyTitle}
          </p>
          <p className="mt-2 text-sm text-[#60594E]">{t.catalogue.emptyHint}</p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('ALL');
            }}
            className="mt-5 inline-flex min-h-[40px] items-center rounded-md border border-[#E2D9C8] bg-[#FCFBF7] px-4 py-2 text-sm font-medium text-[#173A2B] transition-colors hover:bg-[#F2ECE1]"
          >
            {t.catalogue.clearFilters}
          </button>
        </section>
      ) : viewMode === 'cards' ? (
        <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredBooks.map((book) => {
            const primaryTitle =
              language === 'kn' && book.titleKn ? book.titleKn : book.title;
            const secondaryTitle =
              language === 'kn' ? book.title : book.titleKn;
            const primaryAuthor =
              language === 'kn' && book.authorKn ? book.authorKn : book.author;

            return (
              <article
                key={book.id}
                className="group flex flex-col rounded-lg border border-[#E2D9C8] bg-[#FFFFFF] p-4 transition-colors hover:border-[#C9BFA9]"
              >
                <BookCover book={book} language={language} size="card" />

                <div className="mt-4 flex flex-1 flex-col">
                  <p className="text-xs text-[#60594E] truncate">
                    {t.categories[book.category]} ·{' '}
                    <span className="tabular-nums">{book.year}</span>
                  </p>

                  <h3 className="mt-1.5 text-base font-semibold leading-snug text-[#1F2421]">
                    {primaryTitle}
                  </h3>

                  {secondaryTitle && secondaryTitle !== primaryTitle && (
                    <p className="mt-0.5 text-xs text-[#60594E] truncate">
                      {secondaryTitle}
                    </p>
                  )}

                  <p className="mt-1 text-sm text-[#3D4540]">{primaryAuthor}</p>

                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-[#EFE9DD] pt-3.5 text-xs">
                    <span
                      className={`font-semibold ${
                        book.available ? 'text-[#173A2B]' : 'text-[#6F5139]'
                      }`}
                    >
                      {book.available
                        ? t.catalogue.available
                        : t.catalogue.issued}
                    </span>

                    {book.available ? (
                      <button
                        type="button"
                        onClick={() => onQuickIssue(book.id)}
                        className="font-medium text-[#173A2B] underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                      >
                        {t.catalogue.quickIssueBtn}
                      </button>
                    ) : (
                      <span className="text-[#60594E] tabular-nums">
                        {book.code}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <section className="overflow-hidden rounded-lg border border-[#E2D9C8] bg-[#FFFFFF]">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#E2D9C8] bg-[#F7F3EB] text-xs font-medium text-[#60594E]">
                  <th className="py-3 pl-5 pr-3">{t.catalogue.colCode}</th>
                  <th className="py-3 px-3">{t.catalogue.colTitle}</th>
                  <th className="py-3 px-3">{t.catalogue.colAuthor}</th>
                  <th className="py-3 px-3">{t.catalogue.colCategory}</th>
                  <th className="py-3 px-3 text-right">
                    {t.catalogue.colYear}
                  </th>
                  <th className="py-3 pl-3 pr-5 text-right">
                    {t.catalogue.colStatus}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DD]">
                {filteredBooks.map((book) => {
                  const primaryTitle =
                    language === 'kn' && book.titleKn
                      ? book.titleKn
                      : book.title;
                  const secondaryTitle =
                    language === 'kn' ? book.title : book.titleKn;
                  const primaryAuthor =
                    language === 'kn' && book.authorKn
                      ? book.authorKn
                      : book.author;

                  return (
                    <tr
                      key={book.id}
                      className="transition-colors hover:bg-[#FCFBF7]"
                    >
                      <td className="py-3 pl-5 pr-3 text-xs text-[#60594E] tabular-nums whitespace-nowrap">
                        {book.code}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <BookCover
                            book={book}
                            language={language}
                            size="thumb"
                          />
                          <div className="min-w-0">
                            <p className="font-medium text-[#1F2421]">
                              {primaryTitle}
                            </p>
                            {secondaryTitle &&
                              secondaryTitle !== primaryTitle && (
                                <p className="text-xs text-[#60594E]">
                                  {secondaryTitle}
                                </p>
                              )}
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#3D4540]">
                        {primaryAuthor}
                      </td>
                      <td className="py-3 px-3 text-[#60594E]">
                        {t.categories[book.category]}
                      </td>
                      <td className="py-3 px-3 text-right text-[#60594E] tabular-nums">
                        {book.year}
                      </td>
                      <td className="py-3 pl-3 pr-5 text-right whitespace-nowrap">
                        <span
                          className={`text-xs font-semibold ${
                            book.available ? 'text-[#173A2B]' : 'text-[#6F5139]'
                          }`}
                        >
                          {book.available
                            ? t.catalogue.available
                            : t.catalogue.issued}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Add Book Modal */}
      <Modal
        open={isAddOpen}
        title={t.catalogue.modalTitle}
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
              htmlFor="book-title-en"
              className="mb-1.5 block text-xs font-medium text-[#3D4540]"
            >
              {t.catalogue.fieldTitleEn} *
            </label>
            <input
              id="book-title-en"
              type="text"
              value={titleEn}
              onChange={(e) => setTitleEn(e.target.value)}
              className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
              required
            />
          </div>

          <div>
            <label
              htmlFor="book-title-kn"
              className="mb-1.5 block text-xs font-medium text-[#3D4540]"
            >
              {t.catalogue.fieldTitleKn}{' '}
              <span className="font-normal text-[#60594E]">
                ({t.catalogue.optionalHint})
              </span>
            </label>
            <input
              id="book-title-kn"
              type="text"
              value={titleKn}
              onChange={(e) => setTitleKn(e.target.value)}
              className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="book-author-en"
                className="mb-1.5 block text-xs font-medium text-[#3D4540]"
              >
                {t.catalogue.fieldAuthorEn} *
              </label>
              <input
                id="book-author-en"
                type="text"
                value={authorEn}
                onChange={(e) => setAuthorEn(e.target.value)}
                className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
                required
              />
            </div>

            <div>
              <label
                htmlFor="book-author-kn"
                className="mb-1.5 block text-xs font-medium text-[#3D4540]"
              >
                {t.catalogue.fieldAuthorKn}{' '}
                <span className="font-normal text-[#60594E]">
                  ({t.catalogue.optionalHint})
                </span>
              </label>
              <input
                id="book-author-kn"
                type="text"
                value={authorKn}
                onChange={(e) => setAuthorKn(e.target.value)}
                className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="book-category"
                className="mb-1.5 block text-xs font-medium text-[#3D4540]"
              >
                {t.catalogue.fieldCategory}
              </label>
              <select
                id="book-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as BookCategory)}
                className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
              >
                {BOOK_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {t.categories[cat]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="book-year"
                className="mb-1.5 block text-xs font-medium text-[#3D4540]"
              >
                {t.catalogue.fieldYear}
              </label>
              <input
                id="book-year"
                type="number"
                min={1800}
                max={2100}
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] tabular-nums focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="book-language"
              className="mb-1.5 block text-xs font-medium text-[#3D4540]"
            >
              {t.catalogue.fieldLanguage}
            </label>
            <select
              id="book-language"
              value={languageTag}
              onChange={(e) =>
                setLanguageTag(e.target.value as 'Kannada' | 'English')
              }
              className="h-10 w-full rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-3 text-sm text-[#1F2421] focus:border-[#173A2B] focus:outline-none focus:ring-2 focus:ring-[#173A2B]/15"
            >
              <option value="Kannada">{t.bookLanguages.Kannada}</option>
              <option value="English">{t.bookLanguages.English}</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-[#EFE9DD] pt-4">
            <button
              type="button"
              onClick={() => setIsAddOpen(false)}
              className="min-h-[40px] rounded-md border border-[#E2D9C8] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#3D4540] transition-colors hover:bg-[#F2ECE1]"
            >
              {t.catalogue.cancel}
            </button>
            <button
              type="submit"
              className="min-h-[40px] rounded-md bg-[#173A2B] px-5 py-2 text-sm font-medium text-[#FCFBF7] transition-colors hover:bg-[#1F4E3A]"
            >
              {t.catalogue.saveBook}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
