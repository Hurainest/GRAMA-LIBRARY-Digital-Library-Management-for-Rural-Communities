# GRAMA LIBRARY — ಗ್ರಾಮ ಗ್ರಂಥಾಲಯ

A clean, modern, and bilingual web prototype for managing small rural libraries in Karnataka, India. Built as an academic societal project to help librarians transition from handwritten registers to a simple digital interface.

## Live Prototype

**[Open GRAMA LIBRARY Prototype]( https://hurainest.github.io/GRAMA-LIBRARY-Digital-Library-Management-for-Rural-Communities/)**

> Note: This prototype stores all changes locally in your browser using `localStorage`, so books, members, and loan updates persist on your device without needing a backend server or login.

---

## Features

- **Dashboard**: Overview of total books, registered members, currently issued books, and available books, alongside a category breakdown chart, quick navigation links, and an active loans summary.
- **Book Catalogue**: Browse books in either a **Cards** or **Table** layout, search by English or Kannada title/author/shelf code, filter by category, and add new books via a clean modal form.
- **Issue & Return**: Select a registered member and an available book to record a loan with a due date (defaults to 14 days), monitor active and overdue loans, and return books to automatically update availability and dashboard counts.
- **Members Directory**: View registered village readers with their member ID, contact number, and currently borrowed book titles; search members; and register new members with duplicate-ID protection.
- **Bilingual Support (English / ಕನ್ನಡ)**: Instant language toggle in the sidebar (and mobile header) translating navigation, headings, buttons, forms, categories, statuses, empty states, and confirmation messages using **Noto Sans Kannada**.
- **Responsive Design**: Warm library-inspired theme (deep forest green, cream, white, and subtle brown) with a fixed desktop sidebar and a slide-out mobile menu.

## Sample Data Included

- **18 Books** across six categories (*Kannada Literature*, *Agriculture & Rural Life*, *History & Heritage*, *Science & Education*, *English Classics*, and *Children & Stories*), featuring both Kannada and English titles.
- **10 Registered Members** (`GL-001` to `GL-010`).
- **5 Pre-Issued Books** (including one overdue sample loan to demonstrate due-date status indicators).

## Tech Stack

- **React 19** + **TypeScript**
- **Vite**
- **Tailwind CSS v4**
- **Lucide React** (icons)
- **Google Fonts**: Fraunces, Plus Jakarta Sans, and Noto Sans Kannada
- **Browser `localStorage`** for client-side persistence

## Project Structure

```text
├── index.html                  # Page metadata and Google Fonts
├── src/
│   ├── App.tsx                 # Root state, navigation, and persistence wiring
│   ├── index.css               # Theme tokens and typography rules
│   ├── types.ts                # TypeScript interfaces
│   ├── data/
│   │   ├── sampleData.ts       # Sample books, members, and initial loans
│   │   └── translations.ts     # English & Kannada UI dictionary
│   ├── utils/
│   │   └── storage.ts          # localStorage helpers
│   └── components/
│       ├── Sidebar.tsx         # Desktop sidebar & mobile drawer with language toggle
│       ├── DashboardView.tsx   # Overview metrics, chart, and quick links
│       ├── CatalogueView.tsx   # Searchable book catalogue & Add Book modal
│       ├── IssueReturnView.tsx # Book lending & return tracker
│       ├── MembersView.tsx     # Member directory & Add Member modal
│       ├── BookCover.tsx       # Book cover photos & typographic clothbound fallbacks
│       └── Modal.tsx           # Reusable accessible dialog
└── package.json
```

## Running Locally

```bash
# Install dependencies
npm install

# Start the development server (runs on http://localhost:3000)
npm run dev

# Type-check the project
npm run lint

# Build for production
npm run build
```

## Scope

This project is an **academic societal-project prototype** designed for demonstration and usability feedback. It intentionally excludes authentication, payments, messaging, and backend database infrastructure so the codebase stays lightweight and beginner-friendly.
