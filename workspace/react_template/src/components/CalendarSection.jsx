import { useState } from 'react';

const CalendarSection = ({ preview = false }) => {
  const [currentDate] = useState(new Date());
  const [events] = useState([
    { id: 1, title: 'Project Review', date: '2025-09-02', time: '10:00' },
    { id: 2, title: 'Client Call', date: '2025-09-03', time: '15:30' },
    { id: 3, title: 'Team Standup', date: '2025-09-04', time: '09:00' }
  ]);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the first day of the month
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(day);
    }
    
    return days;
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { 
      month: 'long', 
      year: 'numeric' 
    });
  };

  const isToday = (day) => {
    const today = new Date();
    return day === today.getDate() && 
           currentDate.getMonth() === today.getMonth() && 
           currentDate.getFullYear() === today.getFullYear();
  };

  const hasEvent = (day) => {
    const dateStr = `${currentDate.getFullYear()}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.some(event => event.date === dateStr);
  };

  const days = getDaysInMonth(currentDate);
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className={`bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 shadow-lg ${preview ? '' : 'min-h-[calc(100vh-200px)]'}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <span className="mr-2">📅</span>
          Calendar
        </h2>
        {preview && (
          <span className="text-sm text-gray-400">View all →</span>
        )}
      </div>

      {/* Calendar Header */}
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-center text-blue-400 mb-4">
          {formatDate(currentDate)}
        </h3>
        
        {/* Week Days */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {weekDays.map((day) => (
            <div key={day} className="text-center text-sm text-gray-400 py-2">
              {day}
            </div>
          ))}
        </div>
        
        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-1">
          {days.map((day, index) => (
            <div
              key={index}
              className={`aspect-square flex items-center justify-center text-sm rounded-lg transition-all duration-300 ${
                day === null 
                  ? '' 
                  : isToday(day)
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg shadow-blue-500/25'
                    : hasEvent(day)
                      ? 'bg-purple-500/20 text-purple-400 hover:bg-purple-500/30'
                      : 'text-gray-300 hover:bg-gray-700/50'
              }`}
            >
              {day && (
                <span className="relative">
                  {day}
                  {hasEvent(day) && !isToday(day) && (
                    <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-purple-400 rounded-full"></div>
                  )}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Events */}
      {!preview && (
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-white mb-3">Upcoming Events</h4>
          <div className="space-y-2">
            {events.slice(0, 3).map((event) => (
              <div
                key={event.id}
                className="bg-gray-800/30 rounded-xl p-3 border border-gray-700/30 hover:bg-gray-700/30 transition-all duration-300"
              >
                <div className="flex justify-between items-center">
                  <span className="text-white font-medium">{event.title}</span>
                  <span className="text-sm text-gray-400">{event.time}</span>
                </div>
                <div className="text-sm text-gray-400 mt-1">{event.date}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CalendarSection;