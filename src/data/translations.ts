import type { BookCategory, Language } from '../types';

export interface Translations {
  appName: string;
  appNameKn: string;
  tagline: string;
  locationLabel: string;
  languageLabel: string;

  nav: {
    dashboard: string;
    catalogue: string;
    issue: string;
    members: string;
  };

  dashboard: {
    heading: string;
    subtitle: string;
    heroCaption: string;
    totalBooks: string;
    registeredMembers: string;
    issuedBooks: string;
    availableBooks: string;
    booksLabel: string;
    membersLabel: string;
    onLoanNote: string;
    readyToBorrow: string;
    collectionSummary: string;
    collectionSummaryHint: string;
    quickActions: string;
    quickCatalogue: string;
    quickCatalogueDesc: string;
    quickIssue: string;
    quickIssueDesc: string;
    quickMembers: string;
    quickMembersDesc: string;
    recentLoans: string;
    viewAllLoans: string;
    noActiveLoans: string;
    overdueLabel: string;
    onTimeLabel: string;
    duePrefix: string;
    availabilityRatio: string;
  };

  catalogue: {
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    addBook: string;
    cardsView: string;
    tableView: string;
    available: string;
    issued: string;
    resultsCount: (shown: number, total: number) => string;
    emptyTitle: string;
    emptyHint: string;
    clearFilters: string;
    colTitle: string;
    colAuthor: string;
    colCategory: string;
    colYear: string;
    colStatus: string;
    colCode: string;
    colLanguage: string;
    modalTitle: string;
    fieldTitleEn: string;
    fieldTitleKn: string;
    fieldAuthorEn: string;
    fieldAuthorKn: string;
    fieldCategory: string;
    fieldYear: string;
    fieldLanguage: string;
    saveBook: string;
    cancel: string;
    optionalHint: string;
    validationRequired: string;
    bookAddedToast: (title: string) => string;
    quickIssueBtn: string;
  };

  issue: {
    heading: string;
    subtitle: string;
    issueCardTitle: string;
    issueCardHint: string;
    selectMember: string;
    selectMemberPlaceholder: string;
    selectBook: string;
    selectBookPlaceholder: string;
    dueDateLabel: string;
    dueDateHint: string;
    issueButton: string;
    noAvailableBooks: string;
    issuedListTitle: string;
    issuedCount: (count: number) => string;
    colBook: string;
    colMember: string;
    colIssuedOn: string;
    colDueDate: string;
    colStatus: string;
    colAction: string;
    returnButton: string;
    statusOverdue: string;
    statusOnLoan: string;
    emptyLoansTitle: string;
    emptyLoansHint: string;
    validationSelectBoth: string;
    validationDate: string;
    issuedToast: (book: string, member: string) => string;
    returnedToast: (book: string) => string;
  };

  members: {
    heading: string;
    subtitle: string;
    searchPlaceholder: string;
    addMember: string;
    totalCount: (count: number) => string;
    colId: string;
    colName: string;
    colContact: string;
    colBorrowed: string;
    colCurrentBooks: string;
    noBorrowedBooks: string;
    booksBorrowedSuffix: string;
    emptyTitle: string;
    emptyHint: string;
    clearSearch: string;
    modalTitle: string;
    fieldName: string;
    fieldNameKn: string;
    fieldMemberId: string;
    fieldContact: string;
    fieldVillage: string;
    saveMember: string;
    cancel: string;
    validationRequired: string;
    validationDuplicateId: string;
    memberAddedToast: (name: string) => string;
  };

  categories: Record<BookCategory, string>;
  bookLanguages: {
    Kannada: string;
    English: string;
  };
  common: {
    close: string;
    menu: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    appName: 'GRAMA LIBRARY',
    appNameKn: 'ಗ್ರಾಮ ಗ್ರಂಥಾಲಯ',
    tagline: 'Community reading room register',
    locationLabel: 'Rural Public Library · Karnataka',
    languageLabel: 'Language',

    nav: {
      dashboard: 'Dashboard',
      catalogue: 'Book Catalogue',
      issue: 'Issue & Return',
      members: 'Members',
    },

    dashboard: {
      heading: 'Library Overview',
      subtitle: 'Daily snapshot of books, readers, and active loans.',
      heroCaption: 'Simple digital register for village reading rooms across Karnataka.',
      totalBooks: 'Total Books',
      registeredMembers: 'Registered Members',
      issuedBooks: 'Currently Issued',
      availableBooks: 'Available Books',
      booksLabel: 'volumes',
      membersLabel: 'readers',
      onLoanNote: 'with village readers',
      readyToBorrow: 'on shelf now',
      collectionSummary: 'Collection by Category',
      collectionSummaryHint: 'Available vs. currently issued books in each section',
      quickActions: 'Quick Navigation',
      quickCatalogue: 'Browse Book Catalogue',
      quickCatalogueDesc: 'Search by title or author, or add a new book.',
      quickIssue: 'Issue or Return a Book',
      quickIssueDesc: 'Record loans and check upcoming due dates.',
      quickMembers: 'Manage Members',
      quickMembersDesc: 'View borrowing history or register a reader.',
      recentLoans: 'Active Loans',
      viewAllLoans: 'Manage all',
      noActiveLoans: 'All books are currently on the shelf.',
      overdueLabel: 'Overdue',
      onTimeLabel: 'On loan',
      duePrefix: 'Due',
      availabilityRatio: 'of collection available',
    },

    catalogue: {
      heading: 'Book Catalogue',
      subtitle: 'Browse Kannada and English titles kept in the library.',
      searchPlaceholder: 'Search by title or author…',
      allCategories: 'All Categories',
      addBook: 'Add Book',
      cardsView: 'Cards',
      tableView: 'Table',
      available: 'Available',
      issued: 'Issued',
      resultsCount: (shown, total) => `Showing ${shown} of ${total} books`,
      emptyTitle: 'No matching books found',
      emptyHint: 'Try a different search term or switch back to all categories.',
      clearFilters: 'Clear filters',
      colTitle: 'Title',
      colAuthor: 'Author',
      colCategory: 'Category',
      colYear: 'Year',
      colStatus: 'Availability',
      colCode: 'Shelf ID',
      colLanguage: 'Language',
      modalTitle: 'Add a New Book',
      fieldTitleEn: 'Book Title (English / Transliterated)',
      fieldTitleKn: 'Title in Kannada',
      fieldAuthorEn: 'Author Name',
      fieldAuthorKn: 'Author Name in Kannada',
      fieldCategory: 'Category',
      fieldYear: 'Publication Year',
      fieldLanguage: 'Book Language',
      saveBook: 'Save Book',
      cancel: 'Cancel',
      optionalHint: 'optional',
      validationRequired: 'Please enter both the book title and author name.',
      bookAddedToast: (title) => `Added "${title}" to the catalogue.`,
      quickIssueBtn: 'Issue',
    },

    issue: {
      heading: 'Issue & Return',
      subtitle: 'Lend available books to members and record returns.',
      issueCardTitle: 'Issue a Book',
      issueCardHint: 'Select a registered member and an available book from the shelf.',
      selectMember: 'Member',
      selectMemberPlaceholder: 'Select a member…',
      selectBook: 'Available Book',
      selectBookPlaceholder: 'Select an available book…',
      dueDateLabel: 'Due Date',
      dueDateHint: 'Default lending period is 14 days.',
      issueButton: 'Issue Book',
      noAvailableBooks: 'No books are currently available to issue.',
      issuedListTitle: 'Currently Issued Books',
      issuedCount: (count) => `${count} active ${count === 1 ? 'loan' : 'loans'}`,
      colBook: 'Book',
      colMember: 'Borrower',
      colIssuedOn: 'Issued On',
      colDueDate: 'Due Date',
      colStatus: 'Status',
      colAction: 'Action',
      returnButton: 'Return Book',
      statusOverdue: 'Overdue',
      statusOnLoan: 'On loan',
      emptyLoansTitle: 'No books currently issued',
      emptyLoansHint: 'Every volume in the catalogue is available on the shelf.',
      validationSelectBoth: 'Please choose both a member and an available book.',
      validationDate: 'Please select a valid due date.',
      issuedToast: (book, member) => `Issued "${book}" to ${member}.`,
      returnedToast: (book) => `Returned "${book}" to the shelf.`,
    },

    members: {
      heading: 'Library Members',
      subtitle: 'Registered village readers and their current borrowing records.',
      searchPlaceholder: 'Search by name or member ID…',
      addMember: 'Add Member',
      totalCount: (count) => `${count} registered ${count === 1 ? 'member' : 'members'}`,
      colId: 'Member ID',
      colName: 'Member Name',
      colContact: 'Contact Number',
      colBorrowed: 'Active Loans',
      colCurrentBooks: 'Borrowed Books',
      noBorrowedBooks: 'None at present',
      booksBorrowedSuffix: 'issued',
      emptyTitle: 'No matching members found',
      emptyHint: 'Check the name or member ID and try again.',
      clearSearch: 'Clear search',
      modalTitle: 'Register New Member',
      fieldName: 'Full Name',
      fieldNameKn: 'Name in Kannada',
      fieldMemberId: 'Member ID',
      fieldContact: 'Contact Number',
      fieldVillage: 'Hamlet / Ward',
      saveMember: 'Register Member',
      cancel: 'Cancel',
      validationRequired: 'Please enter name, member ID, and contact number.',
      validationDuplicateId: 'That member ID is already registered.',
      memberAddedToast: (name) => `Registered ${name} as a library member.`,
    },

    categories: {
      'Kannada Literature': 'Kannada Literature',
      'English Classics': 'English Classics',
      'Agriculture & Rural Life': 'Agriculture & Rural Life',
      'History & Heritage': 'History & Heritage',
      'Science & Education': 'Science & Education',
      'Children & Stories': 'Children & Stories',
    },
    bookLanguages: {
      Kannada: 'Kannada',
      English: 'English',
    },
    common: {
      close: 'Close',
      menu: 'Menu',
    },
  },

  kn: {
    appName: 'GRAMA LIBRARY',
    appNameKn: 'ಗ್ರಾಮ ಗ್ರಂಥಾಲಯ',
    tagline: 'ಸಮುದಾಯ ಓದುವ ಕೊಠಡಿ ದಾಖಲೆ',
    locationLabel: 'ಗ್ರಾಮೀಣ ಸಾರ್ವಜನಿಕ ಗ್ರಂಥಾಲಯ · ಕರ್ನಾಟಕ',
    languageLabel: 'ಭಾಷೆ',

    nav: {
      dashboard: 'ಮುಖಪುಟ',
      catalogue: 'ಪುಸ್ತಕ ಪಟ್ಟಿ',
      issue: 'ನೀಡಿಕೆ ಮತ್ತು ಹಿಂತಿರುಗಿಸುವಿಕೆ',
      members: 'ಸದಸ್ಯರು',
    },

    dashboard: {
      heading: 'ಗ್ರಂಥಾಲಯ ಅವಲೋಕನ',
      subtitle: 'ಪುಸ್ತಕಗಳು, ಓದುಗರು ಮತ್ತು ನೀಡಿದ ಪುಸ್ತಕಗಳ ದೈನಂದಿನ ಮಾಹಿತಿ.',
      heroCaption: 'ಕರ್ನಾಟಕದ ಗ್ರಾಮೀಣ ಓದುವ ಕೊಠಡಿಗಳಿಗಾಗಿ ಸರಳ ಡಿಜಿಟಲ್ ದಾಖಲೆ ವ್ಯವಸ್ಥೆ.',
      totalBooks: 'ಒಟ್ಟು ಪುಸ್ತಕಗಳು',
      registeredMembers: 'ನೋಂದಾಯಿತ ಸದಸ್ಯರು',
      issuedBooks: 'ನೀಡಿದ ಪುಸ್ತಕಗಳು',
      availableBooks: 'ಲಭ್ಯವಿರುವ ಪುಸ್ತಕಗಳು',
      booksLabel: 'ಪುಸ್ತಕಗಳು',
      membersLabel: 'ಓದುಗರು',
      onLoanNote: 'ಓದುಗರ ಬಳಿ ಇವೆ',
      readyToBorrow: 'ಕಪಾಟಿನಲ್ಲಿವೆ',
      collectionSummary: 'ವಿಭಾಗವಾರು ಪುಸ್ತಕ ಸಂಗ್ರಹ',
      collectionSummaryHint: 'ಪ್ರತಿ ವಿಭಾಗದಲ್ಲಿ ಲಭ್ಯವಿರುವ ಹಾಗೂ ನೀಡಿದ ಪುಸ್ತಕಗಳ ವಿವರ',
      quickActions: 'ತ್ವರಿತ ಸಂಪರ್ಕ',
      quickCatalogue: 'ಪುಸ್ತಕ ಪಟ್ಟಿ ನೋಡಿ',
      quickCatalogueDesc: 'ಶೀರ್ಷಿಕೆ ಅಥವಾ ಲೇಖಕರಿಂದ ಹುಡುಕಿ, ಹೊಸ ಪುಸ್ತಕ ಸೇರಿಸಿ.',
      quickIssue: 'ಪುಸ್ತಕ ನೀಡಿ / ಹಿಂತಿರುಗಿಸಿ',
      quickIssueDesc: 'ಪುಸ್ತಕ ನೀಡಿಕೆಯನ್ನು ದಾಖಲಿಸಿ ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕ ನೋಡಿ.',
      quickMembers: 'ಸದಸ್ಯರ ನಿರ್ವಹಣೆ',
      quickMembersDesc: 'ಸದಸ್ಯರ ಓದುಗ ಮಾಹಿತಿ ನೋಡಿ ಅಥವಾ ಹೊಸಬರನ್ನು ಸೇರಿಸಿ.',
      recentLoans: 'ಪ್ರಸ್ತುತ ನೀಡಿದ ಪುಸ್ತಕಗಳು',
      viewAllLoans: 'ಎಲ್ಲವನ್ನು ನೋಡಿ',
      noActiveLoans: 'ಎಲ್ಲಾ ಪುಸ್ತಕಗಳು ಪ್ರಸ್ತುತ ಗ್ರಂಥಾಲಯದಲ್ಲಿ ಲಭ್ಯವಿವೆ.',
      overdueLabel: 'ಅವಧಿ ಮೀರಿದೆ',
      onTimeLabel: 'ನೀಡಲಾಗಿದೆ',
      duePrefix: 'ಕೊನೆಯ ದಿನಾಂಕ',
      availabilityRatio: 'ಪುಸ್ತಕಗಳು ಲಭ್ಯವಿವೆ',
    },

    catalogue: {
      heading: 'ಪುಸ್ತಕ ಪಟ್ಟಿ',
      subtitle: 'ಗ್ರಂಥಾಲಯದಲ್ಲಿರುವ ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್ ಪುಸ್ತಕಗಳನ್ನು ವೀಕ್ಷಿಸಿ.',
      searchPlaceholder: 'ಪುಸ್ತಕದ ಹೆಸರು ಅಥವಾ ಲೇಖಕರನ್ನು ಹುಡುಕಿ…',
      allCategories: 'ಎಲ್ಲಾ ವಿಭಾಗಗಳು',
      addBook: 'ಪುಸ್ತಕ ಸೇರಿಸಿ',
      cardsView: 'ಕಾರ್ಡ್‌ಗಳು',
      tableView: 'ಪಟ್ಟಿ',
      available: 'ಲಭ್ಯವಿದೆ',
      issued: 'ನೀಡಲಾಗಿದೆ',
      resultsCount: (shown, total) => `${total} ರಲ್ಲಿ ${shown} ಪುಸ್ತಕಗಳು ಕಾಣುತ್ತಿವೆ`,
      emptyTitle: 'ಹೊಂದುವ ಪುಸ್ತಕಗಳು ಸಿಗಲಿಲ್ಲ',
      emptyHint: 'ಬೇರೆ ಪದದಿಂದ ಹುಡುಕಿ ಅಥವಾ ಎಲ್ಲಾ ವಿಭಾಗಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      clearFilters: 'ಫಿಲ್ಟರ್ ತೆರವುಗೊಳಿಸಿ',
      colTitle: 'ಪುಸ್ತಕದ ಹೆಸರು',
      colAuthor: 'ಲೇಖಕರು',
      colCategory: 'ವಿಭಾಗ',
      colYear: 'ವರ್ಷ',
      colStatus: 'ಲಭ್ಯತೆ',
      colCode: 'ಸಂಖ್ಯೆ',
      colLanguage: 'ಭಾಷೆ',
      modalTitle: 'ಹೊಸ ಪುಸ್ತಕ ಸೇರಿಸಿ',
      fieldTitleEn: 'ಪುಸ್ತಕದ ಹೆಸರು (ಇಂಗ್ಲಿಷ್)',
      fieldTitleKn: 'ಪುಸ್ತಕದ ಹೆಸರು (ಕನ್ನಡ)',
      fieldAuthorEn: 'ಲೇಖಕರ ಹೆಸರು',
      fieldAuthorKn: 'ಲೇಖಕರ ಹೆಸರು (ಕನ್ನಡ)',
      fieldCategory: 'ವಿಭಾಗ',
      fieldYear: 'ಪ್ರಕಟಣಾ ವರ್ಷ',
      fieldLanguage: 'ಪುಸ್ತಕದ ಭಾಷೆ',
      saveBook: 'ಪುಸ್ತಕ ಉಳಿಸಿ',
      cancel: 'ರದ್ದುಮಾಡಿ',
      optionalHint: 'ಐಚ್ಛಿಕ',
      validationRequired: 'ದಯವಿಟ್ಟು ಪುಸ್ತಕದ ಹೆಸರು ಮತ್ತು ಲೇಖಕರ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.',
      bookAddedToast: (title) => `"${title}" ಪುಸ್ತಕವನ್ನು ಪಟ್ಟಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.`,
      quickIssueBtn: 'ನೀಡಿ',
    },

    issue: {
      heading: 'ನೀಡಿಕೆ ಮತ್ತು ಹಿಂತಿರುಗಿಸುವಿಕೆ',
      subtitle: 'ಲಭ್ಯವಿರುವ ಪುಸ್ತಕಗಳನ್ನು ಸದಸ್ಯರಿಗೆ ನೀಡಿ ಮತ್ತು ಹಿಂತಿರುಗಿಸಿದ ದಾಖಲೆ ಮಾಡಿ.',
      issueCardTitle: 'ಪುಸ್ತಕ ನೀಡಿ',
      issueCardHint: 'ನೋಂದಾಯಿತ ಸದಸ್ಯರು ಮತ್ತು ಲಭ್ಯವಿರುವ ಪುಸ್ತಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      selectMember: 'ಸದಸ್ಯರು',
      selectMemberPlaceholder: 'ಸದಸ್ಯರನ್ನು ಆಯ್ಕೆಮಾಡಿ…',
      selectBook: 'ಲಭ್ಯವಿರುವ ಪುಸ್ತಕ',
      selectBookPlaceholder: 'ಪುಸ್ತಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ…',
      dueDateLabel: 'ಹಿಂತಿರುಗಿಸುವ ಕೊನೆಯ ದಿನಾಂಕ',
      dueDateHint: 'ಸಾಮಾನ್ಯವಾಗಿ 14 ದಿನಗಳ ಅವಧಿ ನೀಡಲಾಗುತ್ತದೆ.',
      issueButton: 'ಪುಸ್ತಕ ನೀಡಿ',
      noAvailableBooks: 'ಪ್ರಸ್ತುತ ನೀಡಲು ಯಾವುದೇ ಪುಸ್ತಕ ಲಭ್ಯವಿಲ್ಲ.',
      issuedListTitle: 'ಪ್ರಸ್ತುತ ನೀಡಿದ ಪುಸ್ತಕಗಳು',
      issuedCount: (count) => `${count} ಪುಸ್ತಕಗಳು ನೀಡಲಾಗಿದೆ`,
      colBook: 'ಪುಸ್ತಕ',
      colMember: 'ಸದಸ್ಯರು',
      colIssuedOn: 'ನೀಡಿದ ದಿನಾಂಕ',
      colDueDate: 'ಕೊನೆಯ ದಿನಾಂಕ',
      colStatus: 'ಸ್ಥಿತಿ',
      colAction: 'ಕ್ರಿಯೆ',
      returnButton: 'ಹಿಂತಿರುಗಿಸಿ',
      statusOverdue: 'ಅವಧಿ ಮೀರಿದೆ',
      statusOnLoan: 'ನೀಡಲಾಗಿದೆ',
      emptyLoansTitle: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ಪುಸ್ತಕ ನೀಡಿಲ್ಲ',
      emptyLoansHint: 'ಪಟ್ಟಿಯಲ್ಲಿರುವ ಎಲ್ಲಾ ಪುಸ್ತಕಗಳು ಗ್ರಂಥಾಲಯದಲ್ಲಿ ಲಭ್ಯವಿವೆ.',
      validationSelectBoth: 'ದಯವಿಟ್ಟು ಸದಸ್ಯರು ಮತ್ತು ಲಭ್ಯವಿರುವ ಪುಸ್ತಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      validationDate: 'ದಯವಿಟ್ಟು ಸರಿಯಾದ ದಿನಾಂಕವನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
      issuedToast: (book, member) => `"${book}" ಪುಸ್ತಕವನ್ನು ${member} ಅವರಿಗೆ ನೀಡಲಾಗಿದೆ.`,
      returnedToast: (book) => `"${book}" ಪುಸ್ತಕವನ್ನು ಹಿಂತಿರುಗಿಸಲಾಗಿದೆ.`,
    },

    members: {
      heading: 'ಗ್ರಂಥಾಲಯ ಸದಸ್ಯರು',
      subtitle: 'ನೋಂದಾಯಿತ ಗ್ರಾಮೀಣ ಓದುಗರು ಮತ್ತು ಅವರ ಪುಸ್ತಕ ನೀಡಿಕೆ ವಿವರ.',
      searchPlaceholder: 'ಹೆಸರು ಅಥವಾ ಸದಸ್ಯರ ಸಂಖ್ಯೆಯಿಂದ ಹುಡುಕಿ…',
      addMember: 'ಸದಸ್ಯರನ್ನು ಸೇರಿಸಿ',
      totalCount: (count) => `${count} ನೋಂದಾಯಿತ ಸದಸ್ಯರು`,
      colId: 'ಸದಸ್ಯ ಸಂಖ್ಯೆ',
      colName: 'ಸದಸ್ಯರ ಹೆಸರು',
      colContact: 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ',
      colBorrowed: 'ಪಡೆದ ಪುಸ್ತಕಗಳು',
      colCurrentBooks: 'ಪ್ರಸ್ತುತ ಪುಸ್ತಕಗಳ ಹೆಸರು',
      noBorrowedBooks: 'ಪ್ರಸ್ತುತ ಯಾವುದೂ ಇಲ್ಲ',
      booksBorrowedSuffix: 'ಪುಸ್ತಕಗಳು',
      emptyTitle: 'ಹೊಂದುವ ಸದಸ್ಯರು ಸಿಗಲಿಲ್ಲ',
      emptyHint: 'ಹೆಸರು ಅಥವಾ ಸದಸ್ಯ ಸಂಖ್ಯೆಯನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
      clearSearch: 'ಹುಡುಕಾಟ ತೆರವುಗೊಳಿಸಿ',
      modalTitle: 'ಹೊಸ ಸದಸ್ಯರ ನೋಂದಣಿ',
      fieldName: 'ಪೂರ್ಣ ಹೆಸರು',
      fieldNameKn: 'ಹೆಸರು (ಕನ್ನಡ)',
      fieldMemberId: 'ಸದಸ್ಯ ಸಂಖ್ಯೆ',
      fieldContact: 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ',
      fieldVillage: 'ಬಡಾವಣೆ / ಗ್ರಾಮ',
      saveMember: 'ಸದಸ್ಯರನ್ನು ಉಳಿಸಿ',
      cancel: 'ರದ್ದುಮಾಡಿ',
      validationRequired: 'ದಯವಿಟ್ಟು ಹೆಸರು, ಸದಸ್ಯ ಸಂಖ್ಯೆ ಮತ್ತು ಸಂಪರ್ಕ ಸಂಖ್ಯೆಯನ್ನು ನಮೂದಿಸಿ.',
      validationDuplicateId: 'ಈ ಸದಸ್ಯ ಸಂಖ್ಯೆ ಈಗಾಗಲೇ ನೋಂದಾಯಿಸಲ್ಪಟ್ಟಿದೆ.',
      memberAddedToast: (name) => `${name} ಅವರನ್ನು ಸದಸ್ಯರಾಗಿ ನೋಂದಾಯಿಸಲಾಗಿದೆ.`,
    },

    categories: {
      'Kannada Literature': 'ಕನ್ನಡ ಸಾಹಿತ್ಯ',
      'English Classics': 'ಇಂಗ್ಲಿಷ್ ಕ್ಲಾಸಿಕ್ಸ್',
      'Agriculture & Rural Life': 'ಕೃಷಿ ಮತ್ತು ಗ್ರಾಮೀಣ ಬದುಕು',
      'History & Heritage': 'ಇತಿಹಾಸ ಮತ್ತು ಪರಂಪರೆ',
      'Science & Education': 'ವಿಜ್ಞಾನ ಮತ್ತು ಶಿಕ್ಷಣ',
      'Children & Stories': 'ಮಕ್ಕಳ ಕಥೆಗಳು',
    },
    bookLanguages: {
      Kannada: 'ಕನ್ನಡ',
      English: 'ಇಂಗ್ಲಿಷ್',
    },
    common: {
      close: 'ಮುಚ್ಚಿ',
      menu: 'ಮೆನು',
    },
  },
};
