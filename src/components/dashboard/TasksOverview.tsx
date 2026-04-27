
import React from 'react';
import { BarChart } from '@/components/ui/bar-chart';

const data = [
  { name: 'Mon', value: 20 },
  { name: 'Tue', value: 40 },
  { name: 'Wed', value: 30 },
  { name: 'Thu', value: 70 },
  { name: 'Fri', value: 20 },
  { name: 'Sat', value: 40 },
  { name: 'Sun', value: 60 },
];

const TasksOverview = () => {
  return (
    <div className="stats-card h-full">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold">Tasks Overview</h2>
        <button>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5 text-foreground"><circle cx="12" cy="12" r="1"></circle><circle cx="19" cy="12" r="1"></circle><circle cx="5" cy="12" r="1"></circle></svg>
        </button>
      </div>
      
      <div className="h-60">
        <BarChart 
          data={data}
          index="name"
          categories={["value"]}
          colors={["#9b87f5"]}
          yAxisWidth={30}
        />
      </div>
    </div>
  );
};

export default TasksOverview;
