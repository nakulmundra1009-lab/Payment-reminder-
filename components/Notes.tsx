
import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Check, Sparkles, X } from 'lucide-react';
import { Note } from '../types';
import { summarizeNote } from '../services/geminiService';

interface NotesProps {
  notes: Note[];
  onAdd: (n: Note) => void;
  onUpdate: (n: Note) => void;
  onDelete: (id: string) => void;
}

export const Notes: React.FC<NotesProps> = ({ notes, onAdd, onUpdate, onDelete }) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState({ title: '', content: '' });
  const [isSummarizing, setIsSummarizing] = useState<string | null>(null);

  const handleCreate = () => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      title: 'New Note',
      content: '',
      updatedAt: new Date().toISOString()
    };
    onAdd(newNote);
    setEditingId(newNote.id);
    setEditContent({ title: newNote.title, content: newNote.content });
  };

  const handleSave = (id: string) => {
    onUpdate({
      ...notes.find(n => n.id === id)!,
      title: editContent.title,
      content: editContent.content,
      updatedAt: new Date().toISOString()
    });
    setEditingId(null);
  };

  const handleSummarize = async (id: string, content: string) => {
    setIsSummarizing(id);
    const summary = await summarizeNote(content);
    const note = notes.find(n => n.id === id)!;
    onUpdate({ ...note, aiSummary: summary });
    setIsSummarizing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Financial Notes</h2>
          <p className="text-slate-500">Brainstorm ideas, save receipts, or log details.</p>
        </div>
        <button 
          onClick={handleCreate}
          className="bg-indigo-600 text-white px-4 py-2 rounded-xl flex items-center gap-2 font-semibold shadow-md"
        >
          <Plus size={20} />
          New Note
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {notes.map((note) => (
          <div key={note.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col min-h-[200px] transition-shadow hover:shadow-md">
            {editingId === note.id ? (
              <div className="flex-1 flex flex-col space-y-4">
                <input
                  type="text"
                  value={editContent.title}
                  onChange={e => setEditContent(prev => ({ ...prev, title: e.target.value }))}
                  className="text-xl font-bold border-b border-slate-100 outline-none pb-2 focus:border-indigo-500"
                  placeholder="Note Title"
                />
                <textarea
                  value={editContent.content}
                  onChange={e => setEditContent(prev => ({ ...prev, content: e.target.value }))}
                  className="flex-1 w-full bg-slate-50 p-4 rounded-xl resize-none outline-none text-slate-700 min-h-[150px]"
                  placeholder="Start writing..."
                />
                <div className="flex justify-end gap-2">
                  <button onClick={() => setEditingId(null)} className="p-2 text-slate-400 hover:text-slate-600">
                    <X size={20} />
                  </button>
                  <button onClick={() => handleSave(note.id)} className="p-2 text-emerald-500 hover:text-emerald-600">
                    <Check size={20} />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-slate-900">{note.title}</h3>
                  <div className="flex gap-2">
                    <button onClick={() => {
                      setEditingId(note.id);
                      setEditContent({ title: note.title, content: note.content });
                    }} className="text-slate-400 hover:text-indigo-600">
                      <Edit2 size={18} />
                    </button>
                    <button onClick={() => onDelete(note.id)} className="text-slate-400 hover:text-rose-600">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                <p className="text-slate-600 text-sm whitespace-pre-wrap flex-1 mb-4">
                  {note.content || <span className="text-slate-300 italic">Empty note...</span>}
                </p>

                {note.aiSummary && (
                  <div className="bg-indigo-50/50 p-3 rounded-xl border border-indigo-100 mb-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
                    <div className="flex items-center gap-2 mb-1">
                      <Sparkles size={14} className="text-indigo-600" />
                      <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-tighter">AI Summary</span>
                    </div>
                    <p className="text-xs text-indigo-700 leading-tight">{note.aiSummary}</p>
                  </div>
                )}

                <div className="mt-auto pt-4 border-t border-slate-50 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400 font-medium">
                    Updated {new Date(note.updatedAt).toLocaleString()}
                  </span>
                  {!note.aiSummary && note.content && (
                    <button 
                      onClick={() => handleSummarize(note.id, note.content)}
                      disabled={isSummarizing === note.id}
                      className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 disabled:opacity-50"
                    >
                      {isSummarizing === note.id ? 'Summarizing...' : 'AI Summary'}
                      <Sparkles size={12} />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
        {notes.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-400 italic">
            No notes found. Create your first note for financial planning!
          </div>
        )}
      </div>
    </div>
  );
};
