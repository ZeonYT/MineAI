import { useState } from 'react';

const TaskSection = ({ preview = false }) => {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Review project proposal', completed: false, priority: 'high' },
    { id: 2, text: 'Call client about meeting', completed: true, priority: 'medium' },
    { id: 3, text: 'Prepare presentation slides', completed: false, priority: 'high' },
    { id: 4, text: 'Update portfolio website', completed: false, priority: 'low' },
    { id: 5, text: 'Buy groceries', completed: false, priority: 'medium' }
  ]);
  const [newTask, setNewTask] = useState('');

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, {
        id: Date.now(),
        text: newTask,
        completed: false,
        priority: 'medium'
      }]);
      setNewTask('');
    }
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 shadow-red-500/10';
      case 'medium': return 'border-l-yellow-500 shadow-yellow-500/10';
      case 'low': return 'border-l-green-500 shadow-green-500/10';
      default: return 'border-l-blue-500 shadow-blue-500/10';
    }
  };

  const displayTasks = preview ? tasks.slice(0, 3) : tasks;

  return (
    <div className={`bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 shadow-lg ${preview ? '' : 'min-h-[calc(100vh-200px)]'}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <span className="mr-2">✓</span>
          Tasks
          <span className="ml-2 text-sm bg-blue-500/20 text-blue-400 px-2 py-1 rounded-full">
            {tasks.filter(t => !t.completed).length}
          </span>
        </h2>
        {preview && (
          <span className="text-sm text-gray-400">View all →</span>
        )}
      </div>

      {!preview && (
        <div className="mb-4">
          <div className="flex space-x-2">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Add a new task..."
              className="flex-1 bg-gray-800/50 border border-gray-700/50 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent"
            />
            <button
              onClick={addTask}
              className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 px-6 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-blue-500/25"
            >
              Add
            </button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {displayTasks.map((task) => (
          <div
            key={task.id}
            className={`bg-gray-800/30 border-l-4 ${getPriorityColor(task.priority)} rounded-r-xl p-4 transition-all duration-300 hover:bg-gray-700/30 shadow-lg`}
          >
            <div className="flex items-center space-x-3">
              <button
                onClick={() => toggleTask(task.id)}
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  task.completed
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 border-transparent shadow-lg shadow-blue-500/25'
                    : 'border-gray-500 hover:border-blue-400'
                }`}
              >
                {task.completed && <span className="text-white text-sm">✓</span>}
              </button>
              <span className={`flex-1 ${task.completed ? 'text-gray-400 line-through' : 'text-white'}`}>
                {task.text}
              </span>
              <span className={`text-xs px-2 py-1 rounded-full ${
                task.priority === 'high' ? 'bg-red-500/20 text-red-400' :
                task.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-400' :
                'bg-green-500/20 text-green-400'
              }`}>
                {task.priority}
              </span>
            </div>
          </div>
        ))}
      </div>

      {preview && tasks.length > 3 && (
        <div className="mt-4 text-center">
          <span className="text-sm text-gray-400">+{tasks.length - 3} more tasks</span>
        </div>
      )}
    </div>
  );
};

export default TaskSection;