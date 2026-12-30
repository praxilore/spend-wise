const make = (type, list) => list.map(([icon, name]) => ({ type, icon, name }));
export const DEFAULTS = [
  ...make('expense', [['🍔', 'Food'], ['🛍️', 'Shopping'], ['🚌', 'Transport'], ['🏠', 'Rent'], ['💡', 'Bills'], ['💊', 'Healthcare'], ['📚', 'Education'], ['🎬', 'Entertainment'], ['✈️', 'Travel'], ['🤝', 'Udhar given'], ['↩️', 'Udhar repaid'], ['📦', 'Other']]),
  ...make('income', [['💼', 'Salary'], ['💻', 'Freelancing'], ['🏪', 'Business'], ['📈', 'Investments'], ['🎁', 'Gifts'], ['🤲', 'Udhar taken'], ['💰', 'Udhar returned'], ['➕', 'Other']]),
];
