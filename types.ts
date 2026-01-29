
export enum Category {
  FOOD = 'Food',
  RENT = 'Rent',
  UTILITIES = 'Utilities',
  ENTERTAINMENT = 'Entertainment',
  TRANSPORT = 'Transport',
  SHOPPING = 'Shopping',
  HEALTH = 'Health',
  OTHERS = 'Others'
}

export interface Expense {
  id: string;
  amount: number;
  category: Category;
  description: string;
  date: string;
}

export interface Bill {
  id: string;
  title: string;
  amount: number;
  dueDate: string;
  frequency: 'monthly' | 'yearly';
  paid: boolean;
}

export interface Note {
  id: string;
  title: string;
  content: string;
  updatedAt: string;
  aiSummary?: string;
}

export type Tab = 'dashboard' | 'expenses' | 'bills' | 'notes' | 'ai';
