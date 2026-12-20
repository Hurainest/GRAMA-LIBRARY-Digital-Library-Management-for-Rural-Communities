import {
  ArrowLeftRight,
  BookMarked,
  BookOpen,
  LayoutDashboard,
  Menu,
  Users,
  X,
} from 'lucide-react';
import type { Language, PageId } from '../types';
import type { Translations } from '../data/translations';

interface SidebarProps {
  activePage: PageId;
  language: Language;
  t: Translations;
  mobileOpen: boolean;
  onSelectPage: (page: PageId) => void;
  onChangeLanguage: (lang: Language) => void;
  onToggleMobile: (open: boolean) => void;
}

const NAV_ITEMS: Array<{
  id: PageId;
  icon: typeof LayoutDashboard;
}> = [
  { id: 'dashboard', icon: LayoutDashboard },
  { id: 'catalogue', icon: BookOpen },
  { id: 'issue', icon: ArrowLeftRight },
  { id: 'members', icon: Users },
];

export function Sidebar({
  activePage,
  language,
  t,
  mobileOpen,
  onSelectPage,
  onChangeLanguage,
  onToggleMobile,
}: SidebarProps) {
  function handleNavClick(page: PageId) {
    onSelectPage(page);
    onToggleMobile(false);
  }

  const sidebarContent = (
    <div className="flex h-full flex-col bg-[#173A2B] text-[#F7F3EB]">
      {/* Brand Lockup */}
      <div className="flex items-start justify-between px-6 pt-7 pb-6">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#F7F3EB]/12 text-[#F7F3EB]">
              <BookMarked className="h-5 w-5" />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-[#FCFBF7] whitespace-nowrap">
              {t.appName}
            </span>
          </div>
          <p className="mt-2 font-[var(--font-kannada)] text-base font-medium text-[#DCE6DF]">
            {t.appNameKn}
          </p>
          <p className="mt-0.5 text-xs text-[#B7C9BE]">{t.tagline}</p>
        </div>

        <button
          type="button"
          onClick={() => onToggleMobile(false)}
          aria-label={t.common.close}
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-[#DCE6DF] hover:bg-white/10 lg:hidden"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="mx-6 h-px bg-white/12" />

      {/* Navigation Links */}
      <nav aria-label="Main navigation" className="flex-1 space-y-1 px-3 py-5">
        {NAV_ITEMS.map(({ id, icon: Icon }) => {
          const isActive = activePage === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => handleNavClick(id)}
              aria-current={isActive ? 'page' : undefined}
              className={`flex min-h-[44px] w-full items-center gap-3 rounded-md px-3.5 py-2.5 text-left text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7F3EB] ${
                isActive
                  ? 'bg-[#FCFBF7] text-[#173A2B]'
                  : 'text-[#DFEAE3] hover:bg-white/10 hover:text-[#FCFBF7]'
              }`}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="truncate">{t.nav[id]}</span>
            </button>
          );
        })}
      </nav>

      {/* Language Switcher */}
      <div className="border-t border-white/12 px-5 py-5">
        <p className="mb-2.5 text-xs font-medium text-[#B7C9BE]">
          {t.languageLabel}
        </p>
        <div
          role="group"
          aria-label={t.languageLabel}
          className="grid grid-cols-2 gap-1 rounded-md bg-[#10261D] p-1"
        >
          <button
            type="button"
            onClick={() => onChangeLanguage('en')}
            className={`min-h-[36px] rounded-[4px] px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F7F3EB] ${
              language === 'en'
                ? 'bg-[#FCFBF7] text-[#173A2B]'
                : 'text-[#CBD9D0] hover:text-[#FCFBF7]'
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => onChangeLanguage('kn')}
            className={`min-h-[36px] rounded-[4px] px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F7F3EB] ${
              language === 'kn'
                ? 'bg-[#FCFBF7] text-[#173A2B]'
                : 'text-[#CBD9D0] hover:text-[#FCFBF7]'
            }`}
          >
            ಕನ್ನಡ
          </button>
        </div>
        <p className="mt-4 text-[11px] leading-relaxed text-[#A4B9AC]">
          {t.locationLabel}
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Header (compact single row, well under 15% viewport height) */}
      <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b border-[#10261D] bg-[#173A2B] px-4 text-[#FCFBF7] lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => onToggleMobile(true)}
            aria-label={t.common.menu}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md text-[#F7F3EB] hover:bg-white/10"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="font-display truncate text-base font-semibold tracking-tight whitespace-nowrap">
            {language === 'kn' ? t.appNameKn : t.appName}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onChangeLanguage(language === 'en' ? 'kn' : 'en')}
          className="inline-flex min-h-[36px] shrink-0 items-center rounded-md bg-white/12 px-3 py-1.5 text-xs font-medium text-[#FCFBF7] whitespace-nowrap hover:bg-white/20"
        >
          {language === 'en' ? 'ಕನ್ನಡ' : 'English'}
        </button>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[#10261D]/55"
            onClick={() => onToggleMobile(false)}
          />
          <aside className="relative z-10 h-full w-72 max-w-[82vw] shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:block lg:w-64">
        {sidebarContent}
      </aside>
    </>
  );
}
