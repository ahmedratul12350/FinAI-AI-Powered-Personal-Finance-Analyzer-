export const MOCK_TRANSACTIONS = [
  { id: "1", type: "income", amount: 5000, category: "Salary", description: "August Salary", date: "2026-08-01" },
  { id: "2", type: "expense", amount: 1200, category: "Housing", description: "Rent", date: "2026-08-02" },
  { id: "3", type: "expense", amount: 300, category: "Food", description: "Groceries", date: "2026-08-05" },
  { id: "4", type: "expense", amount: 150, category: "Transport", description: "Uber rides", date: "2026-08-08" },
  { id: "5", type: "expense", amount: 200, category: "Shopping", description: "New shoes", date: "2026-08-10" },
  { id: "6", type: "expense", amount: 100, category: "Entertainment", description: "Movie night", date: "2026-08-12" },
  { id: "7", type: "expense", amount: 250, category: "Food", description: "Dining out", date: "2026-08-15" },
];

export const MOCK_BUDGET = {
  id: "b1",
  amount: 2500,
  month: "2026-08",
};

export const MOCK_AI_INSIGHTS = [
  {
    id: "ai1",
    content: "Your expenses increased mainly because Food and Shopping were higher than last month. Food increased by about 20% and Shopping increased by about 15%. Consider setting a lower discretionary spending limit next month.",
    createdAt: "2026-08-16T10:00:00Z"
  },
  {
    id: "ai2",
    content: "Based on your recent spending, you could target $150 less on shopping and $100 less on food, then reduce entertainment by about $50. This would save you $300 next month.",
    createdAt: "2026-08-17T14:30:00Z"
  }
];

// Helper to calculate totals from mock data
export const getSummary = (transactions) => {
  const income = transactions.filter(t => t.type === "income").reduce((acc, t) => acc + t.amount, 0);
  const expense = transactions.filter(t => t.type === "expense").reduce((acc, t) => acc + t.amount, 0);
  const balance = income - expense;
  return { income, expense, balance };
};

export const getExpensesByCategory = (transactions) => {
  const expenses = transactions.filter(t => t.type === "expense");
  const categories = expenses.reduce((acc, t) => {
    acc[t.category] = (acc[t.category] || 0) + t.amount;
    return acc;
  }, {});
  
  return Object.entries(categories).map(([name, value]) => ({ name, value }));
};
