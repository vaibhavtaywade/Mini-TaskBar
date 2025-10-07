import { useState, useEffect } from 'react';
import { Plus, LayoutGrid, AlertCircle } from 'lucide-react';
import { Project, Task, TaskStatus } from './types';
import { api } from './api';
import ProjectCard from './components/ProjectCard';
import KanbanBoard from './components/KanbanBoard';
import Modal from './components/Modal';
import ProjectForm from './components/ProjectForm';
import TaskForm from './components/TaskForm';

function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [showProjectModal, setShowProjectModal] = useState(false);
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [defaultTaskStatus, setDefaultTaskStatus] = useState<TaskStatus>('todo');

  useEffect(() => {
    loadProjects();
  }, []);

  useEffect(() => {
    if (selectedProject) {
      loadTasks(selectedProject._id);
    } else {
      setTasks([]);
    }
  }, [selectedProject]);

  const loadProjects = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.projects.getAll();
      setProjects(data);
      if (data.length > 0 && !selectedProject) {
        setSelectedProject(data[0]);
      }
    } catch (err) {
      setError('Failed to load projects. Make sure the backend server is running.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadTasks = async (projectId: string) => {
    try {
      const data = await api.tasks.getAll(projectId);
      setTasks(data);
    } catch (err) {
      setError('Failed to load tasks');
      console.error(err);
    }
  };

  const handleCreateProject = async (data: Partial<Project>) => {
    try {
      const newProject = await api.projects.create(data);
      setProjects([newProject, ...projects]);
      setShowProjectModal(false);
      setEditingProject(null);
      setSelectedProject(newProject);
    } catch (err) {
      setError('Failed to create project');
      console.error(err);
    }
  };

  const handleUpdateProject = async (data: Partial<Project>) => {
    if (!editingProject) return;

    try {
      const updated = await api.projects.update(editingProject._id, data);
      setProjects(projects.map(p => p._id === updated._id ? updated : p));
      if (selectedProject?._id === updated._id) {
        setSelectedProject(updated);
      }
      setShowProjectModal(false);
      setEditingProject(null);
    } catch (err) {
      setError('Failed to update project');
      console.error(err);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Delete this project and all its tasks?')) return;

    try {
      await api.projects.delete(id);
      setProjects(projects.filter(p => p._id !== id));
      if (selectedProject?._id === id) {
        setSelectedProject(projects.find(p => p._id !== id) || null);
      }
    } catch (err) {
      setError('Failed to delete project');
      console.error(err);
    }
  };

  const handleCreateTask = async (data: Partial<Task>) => {
    if (!selectedProject) return;

    try {
      const newTask = await api.tasks.create({
        ...data,
        projectId: selectedProject._id
      });
      setTasks([...tasks, newTask]);
      setShowTaskModal(false);
      setEditingTask(null);
    } catch (err) {
      setError('Failed to create task');
      console.error(err);
    }
  };

  const handleUpdateTask = async (taskId: string, updates: Partial<Task>) => {
    try {
      const updated = await api.tasks.update(taskId, updates);
      setTasks(tasks.map(t => t._id === updated._id ? updated : t));
      setShowTaskModal(false);
      setEditingTask(null);
    } catch (err) {
      setError('Failed to update task');
      console.error(err);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Delete this task?')) return;

    try {
      await api.tasks.delete(taskId);
      setTasks(tasks.filter(t => t._id !== taskId));
    } catch (err) {
      setError('Failed to delete task');
      console.error(err);
    }
  };

  const handleTasksReorder = async (reorderedTasks: Array<{ id: string; status: string; order: number }>) => {
    try {
      await api.tasks.reorder(reorderedTasks);
      if (selectedProject) {
        loadTasks(selectedProject._id);
      }
    } catch (err) {
      setError('Failed to reorder tasks');
      console.error(err);
    }
  };

  const openProjectModal = (project?: Project) => {
    setEditingProject(project || null);
    setShowProjectModal(true);
  };

  const openTaskModal = (task?: Task, status?: TaskStatus) => {
    setEditingTask(task || null);
    setDefaultTaskStatus(status || 'todo');
    setShowTaskModal(true);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 flex items-center justify-center">
        <div className="text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto p-6">
        <header className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <LayoutGrid className="w-8 h-8 text-blue-600" />
              <h1 className="text-3xl font-bold text-gray-800">Mini TaskBoard</h1>
            </div>
            <button
              onClick={() => openProjectModal()}
              className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="w-5 h-5" />
              New Project
            </button>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3 mb-4">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <p className="text-red-800">{error}</p>
            </div>
          )}

          {projects.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {projects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  isSelected={selectedProject?._id === project._id}
                  onSelect={() => setSelectedProject(project)}
                  onEdit={() => openProjectModal(project)}
                  onDelete={() => handleDeleteProject(project._id)}
                />
              ))}
            </div>
          )}
        </header>

        {!selectedProject ? (
          <div className="text-center py-16">
            <LayoutGrid className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-600 mb-2">No Projects Yet</h2>
            <p className="text-gray-500 mb-6">Create your first project to get started</p>
            <button
              onClick={() => openProjectModal()}
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              <Plus className="w-5 h-5" />
              Create Project
            </button>
          </div>
        ) : (
          <div>
            <div className="mb-6">
              <h2 className="text-2xl font-semibold text-gray-800">{selectedProject.name}</h2>
              {selectedProject.description && (
                <p className="text-gray-600 mt-1">{selectedProject.description}</p>
              )}
            </div>

            <KanbanBoard
              tasks={tasks}
              onTaskUpdate={(taskId, updates) => handleUpdateTask(taskId, updates)}
              onTaskDelete={handleDeleteTask}
              onTaskCreate={(status) => openTaskModal(undefined, status)}
              onTaskEdit={(task) => openTaskModal(task)}
              onTasksReorder={handleTasksReorder}
            />
          </div>
        )}
      </div>

      <Modal
        isOpen={showProjectModal}
        onClose={() => {
          setShowProjectModal(false);
          setEditingProject(null);
        }}
        title={editingProject ? 'Edit Project' : 'Create New Project'}
      >
        <ProjectForm
          project={editingProject}
          onSubmit={editingProject ? handleUpdateProject : handleCreateProject}
          onCancel={() => {
            setShowProjectModal(false);
            setEditingProject(null);
          }}
        />
      </Modal>

      <Modal
        isOpen={showTaskModal}
        onClose={() => {
          setShowTaskModal(false);
          setEditingTask(null);
        }}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          defaultStatus={defaultTaskStatus}
          onSubmit={(data) => {
            if (editingTask) {
              handleUpdateTask(editingTask._id, data);
            } else {
              handleCreateTask(data);
            }
          }}
          onCancel={() => {
            setShowTaskModal(false);
            setEditingTask(null);
          }}
        />
      </Modal>
    </div>
  );
}

export default App;
