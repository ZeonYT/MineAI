import { useState } from 'react';
import TaskSection from './TaskSection';
import ReminderSection from './ReminderSection';
import CalendarSection from './CalendarSection';
import NotesSection from './NotesSection';
import VoiceAssistant from './VoiceAssistant';

const Dashboard = () => {
  const [activeSection, setActiveSection] = useState('dashboard');

  const navigationItems = [
    { id: 'dashboard', icon: '🏠', label: 'Home' },
    { id: 'tasks', icon: '✓', label: 'Tasks' },
    { id: 'reminders', icon: '🔔', label: 'Reminders' },
    { id: 'calendar', icon: '📅', label: 'Calendar' },
    { id: 'notes', icon: '📝', label: 'Notes' }
  ];

  const renderContent = () => {
    switch (activeSection) {
      case 'tasks':
        return <TaskSection />;
      case 'reminders':
        return <ReminderSection />;
      case 'calendar':
        return <CalendarSection />;
      case 'notes':
        return <NotesSection />;
      default:
        return (
          <div className="space-y-6">
            {/* Welcome Header */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent mb-2">
                Good Morning, Alex
              </h1>
              <p className="text-gray-400">Ready to boost your productivity?</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 shadow-lg shadow-blue-500/10">
                <div className="text-2xl font-bold text-blue-400">5</div>
                <div className="text-sm text-gray-400">Tasks Today</div>
              </div>
              <div className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 shadow-lg shadow-purple-500/10">
                <div className="text-2xl font-bold text-purple-400">3</div>
                <div className="text-sm text-gray-400">Reminders</div>
              </div>
            </div>

            {/* Quick Access Sections */}
            <div className="space-y-4">
              <TaskSection preview={true} />
              <ReminderSection preview={true} />
              <CalendarSection preview={true} />
              <NotesSection preview={true} />
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-gray-800/50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/25">
              <span className="text-sm font-bold">AI</span>
            </div>
            <span className="font-semibold">Assistant</span>
          </div>
          <VoiceAssistant />
        </div>
      </div>

      {/* Main Content */}
      <div className="pb-20 px-4 pt-6">
        {renderContent()}
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-md border-t border-gray-800/50">
        <div className="flex justify-around py-2">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`flex flex-col items-center py-2 px-3 rounded-xl transition-all duration-300 ${
                activeSection === item.id
                  ? 'bg-gradient-to-r from-blue-500/20 to-purple-500/20 text-blue-400 shadow-lg shadow-blue-500/25'
                  : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
              }`}
            >
              <span className="text-xl mb-1">{item.icon}</span>
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;