import { useState } from 'react';

const NotesSection = ({ preview = false }) => {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Meeting Notes', content: 'Discussed project timeline and deliverables...', timestamp: '2 hours ago' },
    { id: 2, title: 'Ideas', content: 'New feature concepts for the mobile app...', timestamp: '1 day ago' },
    { id: 3, title: 'Shopping List', content: 'Milk, Bread, Eggs, Coffee...', timestamp: '3 days ago' }
  ]);
  const [newNote, setNewNote] = useState({ title: '', content: '' });
  const [showAddForm, setShowAddForm] = useState(false);

  const addNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      setNotes([{
        id: Date.now(),
        title: newNote.title,
        content: newNote.content,
        timestamp: 'Just now'
      }, ...notes]);
      setNewNote({ title: '', content: '' });
      setShowAddForm(false);
    }
  };

  const displayNotes = preview ? notes.slice(0, 2) : notes;

  return (
    <div className={`bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 shadow-lg ${preview ? '' : 'min-h-[calc(100vh-200px)]'}`}>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white flex items-center">
          <span className="mr-2">📝</span>
          Quick Notes
          <span className="ml-2 text-sm bg-green-500/20 text-green-400 px-2 py-1 rounded-full">
            {notes.length}
          </span>
        </h2>
        {preview ? (
          <span className="text-sm text-gray-400">View all →</span>
        ) : (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 shadow-lg shadow-green-500/25"
          >
            {showAddForm ? 'Cancel' : 'Add Note'}
          </button>
        )}
      </div>

      {/* Add Note Form */}
      {showAddForm && !preview && (
        <div className="mb-6 bg-gray-800/30 rounded-xl p-4 border border-gray-700/30">
          <input
            type="text"
            value={newNote.title}
            onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
            placeholder="Note title..."
            className="w-full bg-gray-700/50 border border-gray-600/50 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-transparent mb-3"
          />
          <textarea
            value={newNote.content}
            onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
            placeholder="Write your note here..."
            rows={4}
            className="w-full bg-gray-700/50 border border-gray-600/50 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-500/50 focus:border-transparent resize-none"
          />
          <div className="flex justify-end mt-3">
            <button
              onClick={addNote}
              className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 px-6 py-2 rounded-lg font-medium transition-all duration-300 shadow-lg shadow-green-500/25"
            >
              Save Note
            </button>
          </div>
        </div>
      )}

      {/* Notes List */}
      <div className="space-y-3">
        {displayNotes.map((note) => (
          <div
            key={note.id}
            className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/30 hover:bg-gray-700/30 transition-all duration-300 shadow-lg hover:shadow-green-500/10"
          >
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-semibold text-white">{note.title}</h4>
              <span className="text-xs text-gray-400 bg-gray-700/50 px-2 py-1 rounded-full">
                {note.timestamp}
              </span>
            </div>
            <p className="text-gray-300 text-sm line-clamp-3">
              {note.content}
            </p>
          </div>
        ))}
      </div>

      {preview && notes.length > 2 && (
        <div className="mt-4 text-center">
          <span className="text-sm text-gray-400">+{notes.length - 2} more notes</span>
        </div>
      )}
    </div>
  );
};

export default NotesSection;