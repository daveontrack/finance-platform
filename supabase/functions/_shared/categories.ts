// Category key -> display label. Edge functions can't import from outside
// supabase/functions/, so this duplicates the label map from the app's
// constants/categories.ts. Keep the two in sync.
const CATEGORY_LABELS: Record<string, string> = {
  food: "Food & Dining",
  groceries: "Groceries",
  transport: "Transport",
  shopping: "Shopping",
  entertainment: "Entertainment",
  health: "Health",
  utilities: "Utilities",
  rent: "Rent",
  education: "Education",
  travel: "Travel",
  insurance: "Insurance",
  subscriptions: "Subscriptions",
  emi: "EMI / Loan",
  personal_care: "Personal Care",
  other: "Other",
  salary: "Salary",
  freelance: "Freelance",
  business: "Business",
  investment: "Investment",
  gift: "Gift",
  other_income: "Other Income",
};

export function getCategoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}
