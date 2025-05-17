
import React from 'react';
import { CustomProgress } from '@/components/ui/custom-progress';

const ActiveProjects = () => {
  return (
    <div className="stats-card">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Active Projects</h2>
        <button>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gray-500"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
        </button>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between mb-2">
            <div>
              <h3 className="font-medium">Incipit</h3>
              <p className="text-sm text-gray-500">
                Optimizes project management with task tracking, timelines, and real-time...
              </p>
            </div>
            <button>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-gray-500"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
            </button>
          </div>
          
          <div className="flex items-center space-x-1 mb-2">
            <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
            <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
            <div className="h-2 w-2 bg-gray-200 rounded-full"></div>
          </div>
          
          <CustomProgress value={65} className="h-2 bg-gray-100" indicatorClassName="bg-brand-purple" />
          
          <div className="flex justify-end mt-1">
            <span className="text-sm text-gray-500">65%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ActiveProjects;
