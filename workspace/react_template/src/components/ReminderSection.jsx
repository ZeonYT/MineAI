import { useState } from 'react';

const ReminderSection = ({ preview = false }) => {
  const [reminders, setReminders] = useState([
    { id: 1, text: 'Team meeting at 2 PM', time: '14:00', urgent: true },
    { id: 2, text: 'Submit quarterly report', time: '17:00', urgent: false },
    { id: 3, text: 'Doctor appointment', time: '10:30', urgent: true },
    { id: 4, text: 'Call mom', time: '19:00', urgent: false }
  ]);

  const displayReminders = preview ? reminders.slice(0, 3) : reminders;

  return (
    <div className={`bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 shadow-lg ${preview ? '' : 'min-h-[calc(100vh-200px)]'}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <span className="mr-2">🔔</span>
          Reminders
          <span className="ml-2 text-sm bg-purple-500/20 text-purple-400 px-2 py-1 rounded-full">
            {reminders.length}
          </span>
        </h2>
        {preview && (
          <span className="text-sm text-gray-400">View all →</span>
        )}
      </div>

      <div className="space-y-3">
        {displayReminders.map((reminder) => (
          <div
            key={reminder.id}
            className={`bg-gray-800/30 rounded-xl p-4 transition-all duration-300 hover:bg-gray-700/30 shadow-lg ${
              reminder.urgent ? 'border border-red-500/30 shadow-red-500/10' : 'border border-gray-700/30'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                {reminder.urgent && (
                  <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                )}
                <span className="text-white">{reminder.text}</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-400 bg-gray-700/50 px-2 py-1 rounded-lg">
                  {reminder.time}
                </span>
                {reminder.urgent && (
                  <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">
                    Urgent
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {!preview && (
        <div className="mt-6">
          <button className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 py-3 rounded-xl font-medium transition-all duration-300 shadow-lg shadow-purple-500/25">
            Add New Reminder
          </button>
        </div>
      )}

      {preview && reminders.length > 3 && (
        <div className="mt-4 text-center">
          <span className="text-sm text-gray-400">+{reminders.length - 3} more reminders</span>
        </div>
      )}
    </div>
  );
};

export default ReminderSection;