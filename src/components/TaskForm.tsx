import React, { useState } from 'react';
import { taskService } from '../services/taskService';
import { X, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface TaskFormProps {
  onClose: () => void;
}

export default function TaskForm({ onClose }: TaskFormProps) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'low' as 'low' | 'medium' | 'high',
    category: 'General',
    dueDate: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    setLoading(true);
    try {
      await taskService.createTask({
        title: formData.title,
        description: formData.description,
        priority: formData.priority,
        category: formData.category,
        dueDate: formData.dueDate ? new Date(formData.dueDate) : null,
        completed: false,
      });
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-xl rounded-[32px] overflow-hidden shadow-2xl"
      >
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold tracking-tight">Create New Task</h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Task Title</label>
            <input
              autoFocus
              type="text"
              required
              placeholder="What needs to be done?"
              value={formData.title}
              onChange={e => setFormData(s => ({ ...s, title: e.target.value }))}
              className="w-full text-2xl font-light placeholder:text-gray-300 focus:outline-none bg-transparent py-2 border-b-2 border-transparent focus:border-black transition-colors"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Description (Optional)</label>
            <textarea
              placeholder="Add some details..."
              rows={3}
              value={formData.description}
              onChange={e => setFormData(s => ({ ...s, description: e.target.value }))}
              className="w-full bg-gray-50 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 ring-black/5 transition-all resize-none font-light"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Priority</label>
              <div className="flex gap-2">
                {(['low', 'medium', 'high'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setFormData(s => ({ ...s, priority: p }))}
                    className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold uppercase tracking-wider border-2 transition-all ${
                      formData.priority === p 
                        ? 'border-black bg-black text-white shadow-md' 
                        : 'border-gray-100 text-gray-400 hover:border-gray-200'
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Category</label>
              <select
                value={formData.category}
                onChange={e => setFormData(s => ({ ...s, category: e.target.value }))}
                className="w-full bg-gray-50 border-2 border-transparent rounded-xl px-4 py-2 text-sm focus:outline-none focus:border-black transition-all appearance-none cursor-pointer"
              >
                <option value="General">General</option>
                <option value="Work">Work</option>
                <option value="Personal">Personal</option>
                <option value="Shopping">Shopping</option>
                <option value="Health">Health</option>
              </select>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between gap-4">
            <div className="flex-grow">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1 block mb-2">Due Date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={e => setFormData(s => ({ ...s, dueDate: e.target.value }))}
                className="w-full bg-gray-50 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 ring-black/5"
              />
            </div>
            
            <div className="flex gap-3 pt-6">
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-3 rounded-2xl text-gray-500 font-semibold hover:bg-gray-100 transition-colors"
              >
                Cancel
              </button>
              <button
                disabled={loading || !formData.title.trim()}
                type="submit"
                className="px-8 py-3 bg-black text-white rounded-2xl font-semibold flex items-center gap-2 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-gray-200"
              >
                {loading ? 'Creating...' : (
                  <>
                    <Check className="w-5 h-5" />
                    Create Task
                  </>
                )}
              </button>
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
