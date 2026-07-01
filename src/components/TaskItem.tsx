import React from 'react';
import { Task, taskService } from '../services/taskService';
import { Calendar, Trash2, CheckCircle2, Circle, Clock, Tag } from 'lucide-react';
import { format } from 'date-fns';
import { motion } from 'motion/react';

interface TaskItemProps {
  task: Task;
}

const TaskItem: React.FC<TaskItemProps> = ({ task }) => {
  const priorityColor = {
    low: 'bg-emerald-50 text-emerald-600',
    medium: 'bg-amber-50 text-amber-600',
    high: 'bg-rose-50 text-rose-600',
  };

  const handleToggle = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await taskService.toggleTask(task.id, !task.completed);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Are you sure you want to delete this task?')) {
      try {
        await taskService.deleteTask(task.id);
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className={`group bg-white p-4 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-start gap-4 ${task.completed ? 'opacity-60' : ''}`}
    >
      <button 
        onClick={handleToggle}
        className="mt-1 flex-shrink-0 transition-transform active:scale-75"
      >
        {task.completed ? (
          <CheckCircle2 className="w-6 h-6 text-black" />
        ) : (
          <Circle className="w-6 h-6 text-gray-300 group-hover:text-black transition-colors" />
        )}
      </button>

      <div className="flex-grow min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <h3 className={`font-semibold text-sm truncate ${task.completed ? 'line-through text-gray-400' : 'text-gray-900'}`}>
            {task.title}
          </h3>
          <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${priorityColor[task.priority]}`}>
            {task.priority}
          </span>
        </div>

        {task.description && (
          <p className={`text-xs text-gray-500 mb-3 line-clamp-2 leading-relaxed font-light ${task.completed ? 'line-through opacity-50' : ''}`}>
            {task.description}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
          {task.category && (
            <div className="flex items-center gap-1.5">
              <Tag className="w-3 h-3" />
              <span>{task.category}</span>
            </div>
          )}
          {task.dueDate && (
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3 h-3" />
              <span>{format(task.dueDate, 'MMM d, yyyy')}</span>
            </div>
          )}
          <div className="flex items-center gap-1.5">
            <Clock className="w-3 h-3" />
            <span>{format(task.createdAt, 'h:mm a')}</span>
          </div>
        </div>
      </div>

      <button 
        onClick={handleDelete}
        className="opacity-0 group-hover:opacity-100 p-2 text-gray-300 hover:text-red-500 transition-all rounded-lg hover:bg-red-50"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </motion.div>
  );
};

export default TaskItem;
