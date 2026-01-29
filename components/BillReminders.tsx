
import React, { useState } from 'react';
import { Bell, Plus, CheckCircle, Circle, Trash2, Calendar as CalendarIcon } from 'lucide-react';
import { Bill } from '../types';

interface BillRemindersProps {
  bills: Bill[];
  onAdd: (b: Bill) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const BillReminders: React.FC<BillRemindersProps> = ({ bills, onAdd, onToggle, onDelete }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newBill, setNewBill] = useState({
    title: '',
    amount: '',
    dueDate: '',
    frequency: 'monthly' as const
  });

  const requestNotification = async () => {
    if ("Notification" in window) {
      const permission = await Notification.requestPermission();
      if (permission === "granted") {
        new Notification("FinMind AI", { body: "Notifications enabled! You'll receive bill reminders here." });
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBill.title || !newBill.amount || !newBill.dueDate) return;
    onAdd({
      id: crypto.randomUUID(),
      title: newBill.title,
      amount: parseFloat(newBill.amount),
      dueDate: newBill.dueDate,
      frequency: newBill.frequency,
      paid: false
    });
    setNewBill({ title: '', amount: '', dueDate: '', frequency: 'monthly' });
    setIsAdding(false);
  };

  const sortedBills = [...bills].sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Bill Reminders</h2>
          <p className="text-slate-500">Stay on top of your recurring payments.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={requestNotification}
            className="p-2 text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50"
            title="Enable Notifications"
          >
            <Bell size={20} />
          </button>
          <button 
            onClick={() => setIsAdding(!isAdding)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold shadow-md shadow-indigo-100"
          >
            <Plus size={20} />
            Add Bill
          </button>
        </div>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl border border-indigo-100 shadow-xl shadow-indigo-50 animate-in slide-in-from-top duration-300">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Bill Name</label>
              <input
                type="text"
                value={newBill.title}
                onChange={e => setNewBill(prev => ({ ...prev, title: e.target.value }))}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                placeholder="Rent, Netflix..."
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Amount ($)</label>
              <input
                type="number"
                value={newBill.amount}
                onChange={e => setNewBill(prev => ({ ...prev, amount: e.target.value }))}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
                placeholder="0.00"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Due Date</label>
              <input
                type="date"
                value={newBill.dueDate}
                onChange={e => setNewBill(prev => ({ ...prev, dueDate: e.target.value }))}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Frequency</label>
              <select
                value={newBill.frequency}
                onChange={e => setNewBill(prev => ({ ...prev, frequency: e.target.value as 'monthly' | 'yearly' }))}
                className="w-full p-2 bg-slate-50 border border-slate-200 rounded-lg outline-none"
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
              </select>
            </div>
          </div>
          <div className="mt-4 flex justify-end gap-3">
            <button type="button" onClick={() => setIsAdding(false)} className="px-4 py-2 text-slate-500">Cancel</button>
            <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-xl font-bold">Add Reminder</button>
          </div>
        </form>
      )}

      {/* Calendar Strip (Simple) */}
      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6 overflow-x-auto">
        <div className="flex-shrink-0 bg-indigo-50 p-3 rounded-2xl text-indigo-600">
          <CalendarIcon size={24} />
        </div>
        <div className="flex gap-4">
          {Array.from({ length: 14 }).map((_, i) => {
            const d = new Date();
            d.setDate(d.getDate() + i);
            const isToday = i === 0;
            const hasBill = bills.some(b => new Date(b.dueDate).toDateString() === d.toDateString());
            return (
              <div key={i} className={`flex flex-col items-center min-w-[50px] p-2 rounded-2xl transition-all ${isToday ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-50 text-slate-500'}`}>
                <span className="text-[10px] font-bold uppercase">{d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <span className="text-lg font-bold">{d.getDate()}</span>
                {hasBill && <div className={`w-1.5 h-1.5 rounded-full mt-1 ${isToday ? 'bg-white' : 'bg-rose-500'}`} />}
              </div>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sortedBills.map((bill) => (
          <div key={bill.id} className={`group relative p-6 bg-white rounded-3xl border transition-all hover:shadow-lg ${bill.paid ? 'border-emerald-100 opacity-75' : 'border-slate-100 shadow-sm'}`}>
            <div className="flex justify-between items-start mb-4">
              <div className={`p-2 rounded-xl ${bill.paid ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'}`}>
                {bill.paid ? <CheckCircle size={20} /> : <Circle size={20} />}
              </div>
              <button onClick={() => onDelete(bill.id)} className="opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-rose-500 transition-opacity">
                <Trash2 size={16} />
              </button>
            </div>
            
            <h3 className={`text-xl font-bold ${bill.paid ? 'line-through text-slate-400' : 'text-slate-900'}`}>{bill.title}</h3>
            <p className="text-2xl font-bold text-indigo-600 mt-1">${bill.amount.toLocaleString()}</p>
            
            <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between text-xs font-bold text-slate-500 uppercase tracking-wider">
              <span>{new Date(bill.dueDate).toLocaleDateString()}</span>
              <span>{bill.frequency}</span>
            </div>

            <button 
              onClick={() => onToggle(bill.id)}
              className={`w-full mt-6 py-2 rounded-xl font-bold text-sm transition-all ${
                bill.paid 
                  ? 'bg-slate-100 text-slate-500' 
                  : 'bg-indigo-600 text-white shadow-md shadow-indigo-100'
              }`}
            >
              {bill.paid ? 'Mark as Unpaid' : 'Mark as Paid'}
            </button>
          </div>
        ))}
        {bills.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400">
            No bills added yet. Start by clicking "Add Bill".
          </div>
        )}
      </div>
    </div>
  );
};
