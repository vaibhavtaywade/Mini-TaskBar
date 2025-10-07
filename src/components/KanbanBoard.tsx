import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import { Task, TaskStatus } from '../types';
import TaskCard from './TaskCard';

interface KanbanBoardProps {
  tasks: Task[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onTaskDelete: (taskId: string) => void;
  onTaskCreate: (status: TaskStatus) => void;
  onTaskEdit: (task: Task) => void;
  onTasksReorder: (tasks: Array<{ id: string; status: string; order: number }>) => void;
}

interface Column {
  id: TaskStatus;
  title: string;
  color: string;
}

const columns: Column[] = [
  { id: 'todo', title: 'To Do', color: 'bg-gray-100' },
  { id: 'in-progress', title: 'In Progress', color: 'bg-blue-100' },
  { id: 'done', title: 'Done', color: 'bg-green-100' }
];

export default function KanbanBoard({
  tasks,
  onTaskUpdate,
  onTaskDelete,
  onTaskCreate,
  onTaskEdit,
  onTasksReorder
}: KanbanBoardProps) {
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [tasksByStatus, setTasksByStatus] = useState<Record<TaskStatus, Task[]>>({
    'todo': [],
    'in-progress': [],
    'done': []
  });

  useEffect(() => {
    const grouped = tasks.reduce((acc, task) => {
      if (!acc[task.status]) acc[task.status] = [];
      acc[task.status].push(task);
      return acc;
    }, {} as Record<TaskStatus, Task[]>);

    setTasksByStatus({
      'todo': grouped['todo'] || [],
      'in-progress': grouped['in-progress'] || [],
      'done': grouped['done'] || []
    });
  }, [tasks]);

  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (status: TaskStatus) => {
    if (!draggedTask || draggedTask.status === status) return;

    const updatedTasks = tasks.map(task => {
      if (task._id === draggedTask._id) {
        return { ...task, status };
      }
      return task;
    });

    const reorderedTasks = updatedTasks.map((task, index) => ({
      id: task._id,
      status: task.status,
      order: index
    }));

    onTasksReorder(reorderedTasks);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {columns.map((column) => (
        <div
          key={column.id}
          className={`${column.color} rounded-lg p-4`}
          onDragOver={handleDragOver}
          onDrop={() => handleDrop(column.id)}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-800">{column.title}</h3>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                {tasksByStatus[column.id]?.length || 0}
              </span>
              <button
                onClick={() => onTaskCreate(column.id)}
                className="p-1.5 hover:bg-white rounded transition-colors"
              >
                <Plus className="w-5 h-5 text-gray-700" />
              </button>
            </div>
          </div>

          <div className="space-y-3 min-h-[200px]">
            {tasksByStatus[column.id]?.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                onEdit={() => onTaskEdit(task)}
                onDelete={() => onTaskDelete(task._id)}
                onDragStart={() => handleDragStart(task)}
                onDragEnd={handleDragEnd}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
