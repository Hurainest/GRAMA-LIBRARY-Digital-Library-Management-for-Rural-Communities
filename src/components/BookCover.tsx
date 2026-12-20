import { useState } from 'react';
import { BookOpen } from 'lucide-react';
import type { Book, Language } from '../types';

const COVER_IMAGE_MAP: Partial<Record<Book['cover'], string>> = {
  literature: '/src/assets/images/cover_literature_1797755785228.jpg',
  agriculture: '/src/assets/images/cover_agriculture_1797755786719.jpg',
  history: '/src/assets/images/cover_history_1797755784576.jpg',
  science: '/src/assets/images/cover_science_1797755789057.jpg',
};

interface BookCoverProps {
  book: Book;
  language: Language;
  size?: 'card' | 'thumb';
}

export function BookCover({ book, language, size = 'card' }: BookCoverProps) {
  const [imageError, setImageError] = useState(false);
  const imageSrc = COVER_IMAGE_MAP[book.cover];
  const displayTitle =
    language === 'kn' && book.titleKn ? book.titleKn : book.title;
  const displayAuthor =
    language === 'kn' && book.authorKn ? book.authorKn : book.author;

  const isThumb = size === 'thumb';

  if (imageSrc && !imageError) {
    return (
      <div
        className={`relative overflow-hidden bg-[#E8DFD3] ${
          isThumb
            ? 'h-12 w-9 rounded-[4px] shrink-0'
            : 'aspect-[3/4] w-full rounded-md'
        }`}
      >
        <img
          src={imageSrc}
          alt={displayTitle}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className={`h-full w-full object-cover object-center transition-transform duration-300 ${
            isThumb ? 'scale-[1.35]' : 'scale-[1.22] group-hover:scale-[1.26]'
          }`}
        />
        {!isThumb && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset ring-black/10"
          />
        )}
      </div>
    );
  }

  // Bespoke clothbound typographic cover for Classics, Children, or image fallback
  const palette =
    book.cover === 'children'
      ? {
          bg: 'bg-[#6F5139]',
          border: 'border-[#E8D7C0]/45',
          text: 'text-[#FAF5EC]',
          sub: 'text-[#EBDCC7]',
          ornament: '#E8D7C0',
        }
      : {
          bg: 'bg-[#173A2B]',
          border: 'border-[#DFD5BE]/40',
          text: 'text-[#FAF6EE]',
          sub: 'text-[#D6DFD6]',
          ornament: '#DFD5BE',
        };

  if (isThumb) {
    return (
      <div
        className={`flex h-12 w-9 shrink-0 items-center justify-center rounded-[4px] ${palette.bg} ${palette.text}`}
        aria-hidden="true"
      >
        <BookOpen className="h-4 w-4 opacity-85" />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[3/4] w-full flex-col justify-between overflow-hidden rounded-md p-4 ${palette.bg} ${palette.text} ring-1 ring-inset ring-black/10`}
    >
      {/* Subtle spine shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/25 to-transparent"
      />

      <div
        className={`relative flex h-full w-full flex-col justify-between border p-3.5 ${palette.border}`}
      >
        <div className="flex items-center justify-between">
          <span className={`text-[11px] font-medium tabular-nums ${palette.sub}`}>
            {book.code}
          </span>
          <span className={`text-[11px] tabular-nums ${palette.sub}`}>
            {book.year}
          </span>
        </div>

        <div className="my-auto py-3 text-center">
          <svg
            viewBox="0 0 64 12"
            className="mx-auto mb-3 h-3 w-12 opacity-65"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="6"
              x2="24"
              y2="6"
              stroke={palette.ornament}
              strokeWidth="1"
            />
            <polygon points="32,1 37,6 32,11 27,6" fill={palette.ornament} />
            <line
              x1="40"
              y1="6"
              x2="64"
              y2="6"
              stroke={palette.ornament}
              strokeWidth="1"
            />
          </svg>
          <p className="font-display line-clamp-3 text-lg font-semibold leading-snug">
            {displayTitle}
          </p>
        </div>

        <p className={`truncate text-center text-xs ${palette.sub}`}>
          {displayAuthor}
        </p>
      </div>
    </div>
  );
}
