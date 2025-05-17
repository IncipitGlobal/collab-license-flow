
import React from 'react';

const Tasks = () => {
  return (
    <div className="stats-card h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Tasks</h2>
        <button>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gray-500"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
        </button>
      </div>
      
      <h3 className="text-sm font-medium mb-4">Recent Tasks</h3>
      
      <div className="h-40 flex items-center justify-center">
        <p className="text-gray-500">No tasks found</p>
      </div>
    </div>
  );
};

export default Tasks;
