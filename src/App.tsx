import React, { useState, useEffect } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth, loginWithGoogle, logout } from './lib/firebase';
import { Task, taskService } from './services/taskService';
import TaskItem from './components/TaskItem';
import TaskForm from './components/TaskForm';
import { LogOut, ListTodo, Plus, CheckCircle2, Circle, Layout } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (user) {
      const unsubscribe = taskService.subscribeTasks(setTasks);
      return () => unsubscribe();
    } else {
      setTasks([]);
    }
  }, [user]);

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const stats = {
    total: tasks.length,
    active: tasks.filter(t => !t.completed).length,
    completed: tasks.filter(t => t.completed).length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex items-center justify-center">
        <div className="animate-pulse flex flex-col items-center">
          <ListTodo className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-gray-500 font-medium">Loading your tasks...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-white flex flex-col lg:flex-row">
        {/* Left Pane - Branding */}
        <div className="lg:w-1/2 bg-[#151619] p-12 flex flex-col justify-between overflow-hidden relative">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-12">
              <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center">
                <Layout className="text-black w-6 h-6" />
              </div>
              <h1 className="text-white text-xl font-bold tracking-tight">SmartTask</h1>
            </div>
            
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-6xl lg:text-8xl font-light text-white leading-none tracking-tighter mb-8"
            >
              Organize your <br />
              <span className="italic font-serif text-gray-400">productivity</span>
            </motion.h2>
            
            <p className="text-gray-400 text-lg max-w-md font-light leading-relaxed">
              The modern way to manage your work, life, and everything in between. 
              Simple, fast, and secure.
            </p>
          </div>

          <div className="relative z-10 flex gap-12 mt-12">
            <div>
              <p className="text-3xl font-light text-white">99k+</p>
              <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Users</p>
            </div>
            <div>
              <p className="text-3xl font-light text-white">1.2M</p>
              <p className="text-xs uppercase tracking-widest text-gray-500 mt-1">Tasks Done</p>
            </div>
          </div>

          {/* Decorative background elements */}
          <div className="absolute top-1/4 -right-24 w-96 h-96 bg-gray-800/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-gray-900/50 to-transparent" />
        </div>

        {/* Right Pane - Auth */}
        <div className="lg:w-1/2 flex items-center justify-center p-8 bg-white">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm text-center"
          >
            <h3 className="text-2xl font-normal text-gray-900 mb-2">Welcome Back</h3>
            <p className="text-gray-500 mb-8 font-light italic font-serif">Sign in to manage your workspace</p>
            
            <button
              onClick={loginWithGoogle}
              className="w-full flex items-center justify-center gap-3 bg-white border border-gray-200 text-gray-900 px-6 py-4 rounded-2xl hover:bg-gray-50 transition-all duration-300 shadow-sm hover:shadow-md group"
            >
              <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
              <span className="font-medium">Continue with Google</span>
            </button>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <p className="text-xs text-gray-400 font-light">
                By signing in, you agree to our <br />
                <span className="underline cursor-pointer">Terms of Service</span> and <span className="underline cursor-pointer">Privacy Policy</span>
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] font-sans text-gray-900">
      {/* Sidebar/Navigation */}
      <nav className="fixed top-0 left-0 right-0 h-16 bg-white border-b border-gray-200 z-50 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
            <Layout className="text-white w-5 h-5" />
          </div>
          <span className="font-bold tracking-tight text-lg">SmartTask</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-1 bg-gray-100 rounded-full p-1 mr-4">
            <button 
              onClick={() => setFilter('all')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filter === 'all' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`}
            >
              All
            </button>
            <button 
              onClick={() => setFilter('active')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filter === 'active' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`}
            >
              Active
            </button>
            <button 
              onClick={() => setFilter('completed')}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${filter === 'completed' ? 'bg-white shadow-sm text-black' : 'text-gray-500 hover:text-black'}`}
            >
              Done
            </button>
          </div>

          <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-bold leading-none">{user.displayName}</p>
              <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-widest">{user.email}</p>
            </div>
            <img src={user.photoURL || ''} className="w-8 h-8 rounded-full border border-gray-200" alt="Avatar" />
            <button 
              onClick={logout}
              className="p-2 text-gray-400 hover:text-red-500 transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-12 px-6 max-w-5xl mx-auto">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-light tracking-tight text-gray-900 mb-2">
              Welcome, <span className="font-serif italic text-gray-500">{user.displayName?.split(' ')[0]}</span>
            </h1>
            <p className="text-gray-500 font-light">
              You have <span className="font-medium text-black">{stats.active}</span> tasks to complete today.
            </p>
          </div>

          <button 
            onClick={() => setShowForm(true)}
            className="bg-black text-white px-6 py-3 rounded-2xl font-semibold flex items-center gap-2 hover:bg-gray-800 transition-all hover:shadow-lg shadow-gray-200"
          >
            <Plus className="w-5 h-5" />
            Add New Task
          </button>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Total</p>
            <p className="text-4xl font-light">{stats.total}</p>
            <div className="mt-4 w-full bg-gray-100 h-1 rounded-full overflow-hidden">
              <div className="bg-gray-300 h-full w-full" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Active</p>
            <p className="text-4xl font-light">{stats.active}</p>
            <div className="mt-4 w-full bg-gray-100 h-1 rounded-full overflow-hidden">
              <div className="bg-orange-500 h-full" style={{ width: `${(stats.active / (stats.total || 1)) * 100}%` }} />
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Completed</p>
            <p className="text-4xl font-light">{stats.completed}</p>
            <div className="mt-4 w-full bg-gray-100 h-1 rounded-full overflow-hidden">
              <div className="bg-green-500 h-full" style={{ width: `${(stats.completed / (stats.total || 1)) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Task List */}
        <div className="space-y-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task: Task) => (
                <TaskItem key={task.id} task={task} />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/50 border-2 border-dashed border-gray-200 rounded-3xl p-12 text-center"
              >
                <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-8 h-8 text-gray-300" />
                </div>
                <h3 className="text-lg font-medium text-gray-900">All caught up!</h3>
                <p className="text-gray-500 font-light mt-1">No tasks in this category. Enjoy your day!</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <AnimatePresence>
        {showForm && (
          <TaskForm onClose={() => setShowForm(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
