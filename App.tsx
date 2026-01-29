
import React, { useState, useEffect } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { ExpenseTracker } from './components/ExpenseTracker';
import { BillReminders } from './components/BillReminders';
import { Notes } from './components/Notes';
import { AiAssistant } from './components/AiAssistant';
import { Tab, Expense, Bill, Note } from './types';

const STORAGE_KEY = 'finmind_data_v1';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('dashboard');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [bills, setBills] = useState<Bill[]>([]);
  const [notes, setNotes] = useState<Note[]>([]);

  // Load data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      setExpenses(parsed.expenses || []);
      setBills(parsed.bills || []);
      setNotes(parsed.notes || []);
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ expenses, bills, notes }));
  }, [expenses, bills, notes]);

  const addExpense = (e: Expense) => setExpenses(prev => [e, ...prev]);
  const deleteExpense = (id: string) => setExpenses(prev => prev.filter(x => x.id !== id));
  
  const addBill = (b: Bill) => setBills(prev => [...prev, b]);
  const toggleBillPaid = (id: string) => setBills(prev => prev.map(b => b.id === id ? { ...b, paid: !b.paid } : b));
  const deleteBill = (id: string) => setBills(prev => prev.filter(x => x.id !== id));

  const addNote = (n: Note) => setNotes(prev => [n, ...prev]);
  const updateNote = (n: Note) => setNotes(prev => prev.map(old => old.id === n.id ? n : old));
  const deleteNote = (id: string) => setNotes(prev => prev.filter(x => x.id !== id));

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard expenses={expenses} bills={bills} setActiveTab={setActiveTab} />;
      case 'expenses':
        return <ExpenseTracker expenses={expenses} onAdd={addExpense} onDelete={deleteExpense} />;
      case 'bills':
        return <BillReminders bills={bills} onAdd={addBill} onToggle={toggleBillPaid} onDelete={deleteBill} />;
      case 'notes':
        return <Notes notes={notes} onAdd={addNote} onUpdate={updateNote} onDelete={deleteNote} />;
      case 'ai':
        return <AiAssistant expenses={expenses} bills={bills} />;
      default:
        return <Dashboard expenses={expenses} bills={bills} setActiveTab={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
