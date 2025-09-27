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
  Camera,
  Building2,
  Map,
  Palette,
  BookOpen,
  Users,
  Mountain,
  Brush,
  Newspaper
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
  },
  // Museum & Cultural Projects
  {
    id: 'museum-exhibition',
    name: 'Museum Exhibition',
    description: 'Curate and manage immersive museum exhibitions',
    icon: <Building2 className="h-6 w-6" />,
    category: 'Museum',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    milestones: [
      'Concept Development',
      'Artifact Acquisition',
      'Exhibition Design',
      'Installation Setup',
      'Public Opening',
      'Educational Programs'
    ],
    roles: ['Curator', 'Exhibition Designer', 'Collections Manager', 'Education Coordinator'],
    documents: ['Exhibition Proposal', 'Loan Agreements', 'Installation Guide', 'Educational Materials']
  },
  {
    id: 'cultural-partnership',
    name: 'Cultural Partnership',
    description: 'Cross-cultural collaborations and international exchanges',
    icon: <Users className="h-6 w-6" />,
    category: 'Museum',
    color: 'bg-amber-100 text-amber-800 border-amber-200',
    milestones: [
      'Partner Identification',
      'Cultural Research',
      'Program Development',
      'Exchange Planning',
      'Implementation',
      'Impact Assessment'
    ],
    roles: ['Cultural Director', 'International Relations', 'Program Manager', 'Community Liaison'],
    documents: ['Partnership Agreement', 'Cultural Guidelines', 'Exchange Program', 'Impact Report']
  },
  // Tourism Projects
  {
    id: 'tourism-experience',
    name: 'Tourism Experience',
    description: 'Design and launch unique travel experiences',
    icon: <Map className="h-6 w-6" />,
    category: 'Tourism',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    milestones: [
      'Market Research',
      'Experience Design',
      'Partner Network',
      'Marketing Launch',
      'Guest Experience',
      'Feedback Integration'
    ],
    roles: ['Tourism Manager', 'Experience Designer', 'Local Guide', 'Marketing Specialist'],
    documents: ['Experience Package', 'Partner Agreements', 'Safety Protocols', 'Marketing Materials']
  },
  {
    id: 'eco-tourism',
    name: 'Eco-Tourism Initiative',
    description: 'Sustainable tourism projects with environmental focus',
    icon: <Mountain className="h-6 w-6" />,
    category: 'Tourism',
    color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    milestones: [
      'Environmental Assessment',
      'Sustainability Planning',
      'Community Engagement',
      'Infrastructure Development',
      'Program Launch',
      'Impact Monitoring'
    ],
    roles: ['Sustainability Manager', 'Environmental Scientist', 'Community Coordinator', 'Tour Operator'],
    documents: ['Environmental Impact Study', 'Sustainability Plan', 'Community Agreement', 'Monitoring Reports']
  },
  // Arts Projects
  {
    id: 'art-installation',
    name: 'Art Installation',
    description: 'Public art projects and interactive installations',
    icon: <Palette className="h-6 w-6" />,
    category: 'Arts',
    color: 'bg-violet-100 text-violet-800 border-violet-200',
    milestones: [
      'Concept Development',
      'Site Selection',
      'Artist Collaboration',
      'Installation Planning',
      'Public Installation',
      'Community Engagement'
    ],
    roles: ['Art Director', 'Installation Artist', 'Technical Coordinator', 'Community Liaison'],
    documents: ['Art Proposal', 'Site Agreement', 'Technical Specifications', 'Installation Manual']
  },
  {
    id: 'artist-residency',
    name: 'Artist Residency',
    description: 'Artist development programs and creative residencies',
    icon: <Brush className="h-6 w-6" />,
    category: 'Arts',
    color: 'bg-violet-100 text-violet-800 border-violet-200',
    milestones: [
      'Artist Selection',
      'Residency Setup',
      'Creative Development',
      'Community Workshops',
      'Final Exhibition',
      'Documentation & Archive'
    ],
    roles: ['Residency Director', 'Mentor Artist', 'Workshop Coordinator', 'Documentation Specialist'],
    documents: ['Residency Agreement', 'Artist Portfolio', 'Workshop Plans', 'Exhibition Catalog']
  },
  // Publishing Projects
  {
    id: 'book-publishing',
    name: 'Book Publishing',
    description: 'End-to-end book publishing and distribution',
    icon: <BookOpen className="h-6 w-6" />,
    category: 'Publishing',
    color: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    milestones: [
      'Manuscript Review',
      'Editorial Process',
      'Design & Layout',
      'Print Production',
      'Marketing Campaign',
      'Distribution Launch'
    ],
    roles: ['Publishing Editor', 'Book Designer', 'Marketing Manager', 'Distribution Coordinator'],
    documents: ['Publishing Contract', 'Style Guide', 'Marketing Plan', 'Distribution Agreement']
  },
  {
    id: 'digital-magazine',
    name: 'Digital Magazine',
    description: 'Digital publication creation and content strategy',
    icon: <Newspaper className="h-6 w-6" />,
    category: 'Publishing',
    color: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    milestones: [
      'Content Strategy',
      'Editorial Calendar',
      'Content Creation',
      'Platform Development',
      'Launch Campaign',
      'Subscriber Growth'
    ],
    roles: ['Editorial Director', 'Content Creator', 'Digital Designer', 'Growth Manager'],
    documents: ['Editorial Guidelines', 'Content Calendar', 'Design System', 'Analytics Report']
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
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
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