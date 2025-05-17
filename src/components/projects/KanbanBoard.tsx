
import React from 'react';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Clock, Plus, MoreHorizontal } from 'lucide-react';

interface KanbanCardProps {
  title: string;
  description: string;
  tags: Array<{ label: string; color: string }>;
  assignees: Array<{ name: string; initials: string }>;
  dueDate?: string;
}

const KanbanCard = ({ title, description, tags, assignees, dueDate }: KanbanCardProps) => {
  return (
    <Card className="mb-3 cursor-grab active:cursor-grabbing">
      <CardHeader className="p-3 pb-0">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-3 pt-2">
        <p className="text-xs text-gray-500 mb-2">{description}</p>
        <div className="flex flex-wrap gap-1 mb-3">
          {tags.map((tag, index) => (
            <Badge 
              key={index} 
              variant="outline" 
              className={`text-xs bg-${tag.color}-50 text-${tag.color}-600 border-${tag.color}-200`}
            >
              {tag.label}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-3 pt-0 flex items-center justify-between">
        <div className="flex -space-x-2">
          {assignees.map((assignee, index) => (
            <Avatar key={index} className="h-6 w-6 border-2 border-white">
              <AvatarFallback className="text-xs">{assignee.initials}</AvatarFallback>
            </Avatar>
          ))}
        </div>
        {dueDate && (
          <div className="flex items-center text-xs text-gray-500">
            <Clock size={12} className="mr-1" />
            <span>{dueDate}</span>
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

interface KanbanColumnProps {
  title: string;
  count: number;
  children?: React.ReactNode;
}

const KanbanColumn = ({ title, count, children }: KanbanColumnProps) => {
  return (
    <div className="w-72 flex-shrink-0">
      <div className="bg-gray-50 rounded-md p-3">
        <div className="flex justify-between items-center mb-3">
          <div>
            <h3 className="font-medium">{title}</h3>
            <span className="text-xs text-gray-500">{count} tasks</span>
          </div>
          <button className="text-gray-400 hover:text-gray-600">
            <Plus size={18} />
          </button>
        </div>
        {children}
        <button className="w-full mt-2 py-1 text-sm text-gray-500 hover:text-gray-700 text-center">
          + Add Task
        </button>
      </div>
    </div>
  );
};

const KanbanBoard = () => {
  const columns = [
    {
      title: 'Idea',
      tasks: [
        {
          title: 'Sports Brand Collaboration',
          description: 'New product line for athletic apparel',
          tags: [
            { label: 'Creative', color: 'blue' },
            { label: 'High Priority', color: 'red' }
          ],
          assignees: [
            { name: 'John Doe', initials: 'JD' }
          ],
          dueDate: 'Jun 15'
        },
        {
          title: 'Animated Series Merchandise',
          description: 'Children\'s clothing line featuring cartoon characters',
          tags: [
            { label: 'Creative', color: 'blue' },
            { label: 'Marketing', color: 'green' }
          ],
          assignees: [
            { name: 'Jane Smith', initials: 'JS' }
          ],
          dueDate: 'Jun 20'
        }
      ]
    },
    {
      title: 'Proposal',
      tasks: [
        {
          title: 'Toy Line License',
          description: 'Character licensing for new toy product',
          tags: [
            { label: 'Legal', color: 'purple' }
          ],
          assignees: [
            { name: 'Jane Smith', initials: 'JS' },
            { name: 'Alex Johnson', initials: 'AJ' }
          ],
          dueDate: 'Jun 20'
        },
        {
          title: 'Digital App Branding',
          description: 'Mobile app featuring licensed characters',
          tags: [
            { label: 'Digital', color: 'teal' },
            { label: 'Legal', color: 'purple' }
          ],
          assignees: [
            { name: 'Alex Johnson', initials: 'AJ' }
          ],
          dueDate: 'Jun 25'
        }
      ]
    },
    {
      title: 'Legal Review',
      tasks: [
        {
          title: 'Food & Beverage Contract',
          description: 'Restaurant chain character usage rights',
          tags: [
            { label: 'Legal', color: 'purple' },
            { label: 'Finance', color: 'emerald' }
          ],
          assignees: [
            { name: 'John Doe', initials: 'JD' },
            { name: 'Jane Smith', initials: 'JS' }
          ],
          dueDate: 'May 28'
        }
      ]
    },
    {
      title: 'Agreement',
      tasks: [
        {
          title: 'Book Publishing Deal',
          description: 'Children\'s book series featuring licensed characters',
          tags: [
            { label: 'Publishing', color: 'amber' },
            { label: 'Finance', color: 'emerald' }
          ],
          assignees: [
            { name: 'Alex Johnson', initials: 'AJ' }
          ],
          dueDate: 'May 30'
        }
      ]
    },
    {
      title: 'Execution',
      tasks: [
        {
          title: 'Video Game Licensing',
          description: 'Mobile game featuring brand characters',
          tags: [
            { label: 'Digital', color: 'teal' },
            { label: 'Finance', color: 'emerald' }
          ],
          assignees: [
            { name: 'John Doe', initials: 'JD' }
          ],
          dueDate: 'Jun 5'
        }
      ]
    },
    {
      title: 'Launched',
      tasks: [
        {
          title: 'Home Decor Line',
          description: 'Branded pillows and bedding products',
          tags: [
            { label: 'Product', color: 'pink' },
            { label: 'Completed', color: 'green' }
          ],
          assignees: [
            { name: 'Jane Smith', initials: 'JS' }
          ],
          dueDate: 'Completed'
        }
      ]
    }
  ];

  return (
    <div className="flex gap-4 overflow-x-auto pb-4">
      {columns.map((column, index) => (
        <KanbanColumn key={index} title={column.title} count={column.tasks.length}>
          {column.tasks.map((task, taskIndex) => (
            <KanbanCard
              key={taskIndex}
              title={task.title}
              description={task.description}
              tags={task.tags}
              assignees={task.assignees}
              dueDate={task.dueDate}
            />
          ))}
        </KanbanColumn>
      ))}
      
      <div className="w-12 flex-shrink-0 flex items-start justify-center pt-12">
        <button className="w-10 h-10 bg-gray-100 rounded-md flex items-center justify-center text-gray-500 hover:bg-gray-200">
          <Plus size={20} />
        </button>
      </div>
    </div>
  );
};

export default KanbanBoard;
