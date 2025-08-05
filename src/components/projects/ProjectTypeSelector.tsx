import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Store, 
  Calendar, 
  FileText, 
  Handshake, 
  Music, 
  Gamepad2,
  Shirt,
  Camera
} from 'lucide-react';

interface ProjectType {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  category: string;
  color: string;
  milestones: string[];
  roles: string[];
  documents: string[];
}

interface ProjectTypeSelectorProps {
  onSelectType: (type: ProjectType) => void;
  selectedType?: string;
}

const projectTypes: ProjectType[] = [
  {
    id: 'co-branded-drop',
    name: 'Co-branded Drop',
    description: 'Collaborative product launch with multiple brands',
    icon: <Handshake className="h-6 w-6" />,
    category: 'Collaboration',
    color: 'bg-purple-100 text-purple-800 border-purple-200',
    milestones: [
      'Partner Agreement',
      'Product Design',
      'Marketing Campaign',
      'Production',
      'Launch Event',
      'Post-Launch Analysis'
    ],
    roles: ['Brand Manager', 'Product Designer', 'Marketing Lead', 'Legal Counsel'],
    documents: ['Co-branding Agreement', 'Marketing Plan', 'Production Contract', 'Distribution Agreement']
  },
  {
    id: 'retail-event',
    name: 'Retail Event',
    description: 'Physical or digital retail activation and promotional events',
    icon: <Store className="h-6 w-6" />,
    category: 'Events',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
    milestones: [
      'Event Planning',
      'Venue Booking',
      'Vendor Coordination',
      'Marketing Launch',
      'Event Execution',
      'Follow-up Analysis'
    ],
    roles: ['Event Manager', 'Marketing Coordinator', 'Vendor Relations', 'Operations Lead'],
    documents: ['Venue Contract', 'Vendor Agreements', 'Marketing Materials', 'Event Insurance']
  },
  {
    id: 'licensing-deal',
    name: 'Licensing Deal',
    description: 'Intellectual property licensing and brand usage agreements',
    icon: <FileText className="h-6 w-6" />,
    category: 'Legal',
    color: 'bg-green-100 text-green-800 border-green-200',
    milestones: [
      'IP Evaluation',
      'Terms Negotiation',
      'Due Diligence',
      'Contract Drafting',
      'Agreement Execution',
      'Performance Monitoring'
    ],
    roles: ['Legal Counsel', 'IP Manager', 'Business Development', 'Compliance Officer'],
    documents: ['Licensing Agreement', 'IP Documentation', 'Financial Terms', 'Quality Standards']
  },
  {
    id: 'music-licensing',
    name: 'Music Licensing',
    description: 'Music rights acquisition and synchronization deals',
    icon: <Music className="h-6 w-6" />,
    category: 'Entertainment',
    color: 'bg-orange-100 text-orange-800 border-orange-200',
    milestones: [
      'Music Discovery',
      'Rights Clearance',
      'Negotiation',
      'Sync Agreement',
      'Production Integration',
      'Release & Royalties'
    ],
    roles: ['Music Supervisor', 'Rights Manager', 'Creative Director', 'Legal Advisor'],
    documents: ['Sync License', 'Master Use License', 'Publishing Agreement', 'Performance Rights']
  },
  {
    id: 'fashion-collaboration',
    name: 'Fashion Collaboration',
    description: 'Designer partnerships and fashion brand collaborations',
    icon: <Shirt className="h-6 w-6" />,
    category: 'Fashion',
    color: 'bg-pink-100 text-pink-800 border-pink-200',
    milestones: [
      'Designer Selection',
      'Concept Development',
      'Sample Creation',
      'Production Planning',
      'Marketing Campaign',
      'Collection Launch'
    ],
    roles: ['Fashion Director', 'Designer', 'Production Manager', 'Marketing Lead'],
    documents: ['Design Agreement', 'Production Contract', 'Distribution Deal', 'Royalty Agreement']
  },
  {
    id: 'gaming-partnership',
    name: 'Gaming Partnership',
    description: 'Video game collaborations and esports partnerships',
    icon: <Gamepad2 className="h-6 w-6" />,
    category: 'Gaming',
    color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    milestones: [
      'Partner Identification',
      'Technical Integration',
      'Content Development',
      'Testing & QA',
      'Launch Campaign',
      'Community Management'
    ],
    roles: ['Game Producer', 'Technical Lead', 'Community Manager', 'Brand Manager'],
    documents: ['Partnership Agreement', 'Technical Specifications', 'Content License', 'Revenue Share']
  },
  {
    id: 'content-creation',
    name: 'Content Creation',
    description: 'Digital content production and creator collaborations',
    icon: <Camera className="h-6 w-6" />,
    category: 'Digital',
    color: 'bg-teal-100 text-teal-800 border-teal-200',
    milestones: [
      'Content Strategy',
      'Creator Selection',
      'Production Planning',
      'Content Creation',
      'Post-Production',
      'Distribution & Analytics'
    ],
    roles: ['Content Director', 'Creative Producer', 'Social Media Manager', 'Analytics Specialist'],
    documents: ['Creator Agreement', 'Content License', 'Usage Rights', 'Performance Metrics']
  },
  {
    id: 'seasonal-campaign',
    name: 'Seasonal Campaign',
    description: 'Holiday and seasonal marketing campaigns',
    icon: <Calendar className="h-6 w-6" />,
    category: 'Marketing',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    milestones: [
      'Campaign Planning',
      'Creative Development',
      'Media Buying',
      'Content Production',
      'Campaign Launch',
      'Performance Review'
    ],
    roles: ['Campaign Manager', 'Creative Director', 'Media Planner', 'Performance Analyst'],
    documents: ['Campaign Brief', 'Media Plan', 'Creative Assets', 'Performance Report']
  }
];

export const ProjectTypeSelector: React.FC<ProjectTypeSelectorProps> = ({
  onSelectType,
  selectedType
}) => {
  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-lg font-semibold mb-2">Choose Project Type</h3>
        <p className="text-sm text-gray-600">
          Select a project type to auto-populate relevant milestones, roles, and documents
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {projectTypes.map((type) => (
          <Card
            key={type.id}
            className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedType === type.id 
                ? 'ring-2 ring-brand-purple border-brand-purple bg-brand-purple/5' 
                : 'hover:border-gray-300'
            }`}
            onClick={() => onSelectType(type)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <div className={`p-2 rounded-md ${type.color.split(' ')[0]} ${type.color.split(' ')[1]}`}>
                  {type.icon}
                </div>
                <Badge variant="outline" className={type.color}>
                  {type.category}
                </Badge>
              </div>
              <CardTitle className="text-base">{type.name}</CardTitle>
              <CardDescription className="text-sm">
                {type.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="space-y-2">
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">Key Milestones:</p>
                  <p className="text-xs text-gray-500">{type.milestones.slice(0, 3).join(', ')}...</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-600 mb-1">Team Roles:</p>
                  <p className="text-xs text-gray-500">{type.roles.slice(0, 2).join(', ')}...</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export { projectTypes };
export type { ProjectType };