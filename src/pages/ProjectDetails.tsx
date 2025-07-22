
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  ArrowLeft, 
  Calendar, 
  DollarSign, 
  Users, 
  Clock, 
  Target,
  FileText,
  MessageSquare,
  BarChart3,
  Settings
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  // Mock project data - in a real app, this would be fetched based on the ID
  const projects = {
    '1': {
      id: 1,
      title: "Incipit Licensing Program",
      description: "Global merchandise licensing program with retail distribution and e-commerce channels. This comprehensive project involves establishing licensing partnerships across multiple territories and product categories.",
      progress: 65,
      team: [
        { id: 1, name: "John Doe", role: "Project Manager", avatar: "JD" },
        { id: 2, name: "Alice Rivera", role: "Legal Counsel", avatar: "AR" },
        { id: 3, name: "Mike Kumar", role: "Business Development", avatar: "MK" }
      ],
      dueDate: "2025-06-30",
      tags: ["Merchandise", "Global", "Retail"],
      status: "In Progress",
      budget: "$500,000",
      spent: "$325,000",
      revenue: "$1,200,000",
      client: "Incipit Corporation",
      startDate: "2025-01-15",
      milestones: [
        { id: 1, title: "Contract Negotiation", status: "Completed", date: "2025-02-15" },
        { id: 2, title: "Partner Onboarding", status: "In Progress", date: "2025-04-01" },
        { id: 3, title: "Product Launch", status: "Pending", date: "2025-06-15" },
        { id: 4, title: "Performance Review", status: "Pending", date: "2025-06-30" }
      ],
      recentActivity: [
        { id: 1, action: "Contract signed with European distributor", date: "2025-01-20", user: "Alice Rivera" },
        { id: 2, action: "Budget approved for marketing campaign", date: "2025-01-18", user: "John Doe" },
        { id: 3, action: "New team member added to project", date: "2025-01-15", user: "Mike Kumar" }
      ]
    },
    '2': {
      id: 2,
      title: "Sports Brand Licensing",
      description: "New athletic apparel line collaboration with international distribution partners. Focus on premium athletic wear with innovative materials and technology integration.",
      progress: 42,
      team: [
        { id: 1, name: "John Doe", role: "Project Manager", avatar: "JD" },
        { id: 4, name: "Tom Wilson", role: "Product Designer", avatar: "TW" }
      ],
      dueDate: "2025-07-15",
      tags: ["Sports", "Apparel", "Technology"],
      status: "Planning",
      budget: "$350,000",
      spent: "$147,000",
      revenue: "$800,000",
      client: "Athletic Brands Inc",
      startDate: "2025-02-01",
      milestones: [
        { id: 1, title: "Market Research", status: "Completed", date: "2025-02-15" },
        { id: 2, title: "Design Phase", status: "In Progress", date: "2025-04-01" },
        { id: 3, title: "Prototype Testing", status: "Pending", date: "2025-05-15" },
        { id: 4, title: "Mass Production", status: "Pending", date: "2025-07-01" }
      ],
      recentActivity: [
        { id: 1, action: "Design prototypes approved", date: "2025-01-22", user: "Tom Wilson" },
        { id: 2, action: "Manufacturing partner selected", date: "2025-01-20", user: "John Doe" },
        { id: 3, action: "Market research completed", date: "2025-01-18", user: "Tom Wilson" }
      ]
    },
    '3': {
      id: 3,
      title: "Character Merchandise",
      description: "Toy product line based on popular animated series characters. Includes action figures, collectibles, and interactive toys with digital integration.",
      progress: 78,
      team: [
        { id: 2, name: "Alice Rivera", role: "Legal Counsel", avatar: "AR" },
        { id: 5, name: "Bob Lee", role: "Creative Director", avatar: "BL" },
        { id: 3, name: "Mike Kumar", role: "Business Development", avatar: "MK" }
      ],
      dueDate: "2025-05-22",
      tags: ["Toys", "Animation", "Collectibles"],
      status: "Review",
      budget: "$280,000",
      spent: "$218,400",
      revenue: "$950,000",
      client: "Animation Studios Ltd",
      startDate: "2024-12-10",
      milestones: [
        { id: 1, title: "Character Rights Secured", status: "Completed", date: "2024-12-20" },
        { id: 2, title: "Product Design", status: "Completed", date: "2025-01-30" },
        { id: 3, title: "Quality Testing", status: "In Progress", date: "2025-04-15" },
        { id: 4, title: "Market Launch", status: "Pending", date: "2025-05-20" }
      ],
      recentActivity: [
        { id: 1, action: "Quality testing phase initiated", date: "2025-01-21", user: "Bob Lee" },
        { id: 2, action: "Marketing materials finalized", date: "2025-01-19", user: "Mike Kumar" },
        { id: 3, action: "Production samples approved", date: "2025-01-17", user: "Alice Rivera" }
      ]
    }
  };

  const project = projects[id as keyof typeof projects];

  if (!project) {
    return (
      <Layout>
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Not Found</h2>
          <p className="text-gray-600 mb-6">The project you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => navigate('/projects')} className="bg-brand-purple hover:bg-brand-dark-purple">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Projects
          </Button>
        </div>
      </Layout>
    );
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Planning': return 'bg-yellow-100 text-yellow-800';
      case 'Review': return 'bg-purple-100 text-purple-800';
      case 'Pending': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const budgetUsed = (parseFloat(project.spent.replace('$', '').replace(',', '')) / parseFloat(project.budget.replace('$', '').replace(',', ''))) * 100;

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={() => navigate('/projects')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{project.title}</h1>
              <p className="text-gray-500">Client: {project.client}</p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={getStatusColor(project.status)}>
              {project.status}
            </Badge>
            <Button variant="outline">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Target className="h-8 w-8 text-blue-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Progress</p>
                  <div className="flex items-center space-x-2">
                    <Progress value={project.progress} className="flex-1" />
                    <span className="text-2xl font-bold">{project.progress}%</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Budget Usage</p>
                  <div className="text-2xl font-bold">{budgetUsed.toFixed(0)}%</div>
                  <p className="text-xs text-gray-500">{project.spent} of {project.budget}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <BarChart3 className="h-8 w-8 text-purple-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Expected Revenue</p>
                  <div className="text-2xl font-bold">{project.revenue}</div>
                  <p className="text-xs text-gray-500">Projected total</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Calendar className="h-8 w-8 text-orange-500" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-500">Due Date</p>
                  <div className="text-2xl font-bold">{new Date(project.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                  <p className="text-xs text-gray-500">{project.dueDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="milestones">Milestones</TabsTrigger>
            <TabsTrigger value="team">Team</TabsTrigger>
            <TabsTrigger value="activity">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Description</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed">{project.description}</p>
                    <div className="mt-4">
                      <h4 className="font-semibold mb-2">Tags</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tags.map((tag, index) => (
                          <Badge key={index} variant="secondary">{tag}</Badge>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <div>
                <Card>
                  <CardHeader>
                    <CardTitle>Project Details</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center">
                      <Clock className="h-4 w-4 text-gray-500 mr-2" />
                      <div>
                        <p className="text-sm font-medium">Start Date</p>
                        <p className="text-sm text-gray-500">{project.startDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 text-gray-500 mr-2" />
                      <div>
                        <p className="text-sm font-medium">Due Date</p>
                        <p className="text-sm text-gray-500">{project.dueDate}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 text-gray-500 mr-2" />
                      <div>
                        <p className="text-sm font-medium">Team Size</p>
                        <p className="text-sm text-gray-500">{project.team.length} members</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <DollarSign className="h-4 w-4 text-gray-500 mr-2" />
                      <div>
                        <p className="text-sm font-medium">Budget</p>
                        <p className="text-sm text-gray-500">{project.budget}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="milestones" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Project Milestones</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.milestones.map((milestone) => (
                    <div key={milestone.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className={`w-3 h-3 rounded-full ${
                          milestone.status === 'Completed' ? 'bg-green-500' :
                          milestone.status === 'In Progress' ? 'bg-blue-500' : 'bg-gray-300'
                        }`} />
                        <div>
                          <h4 className="font-medium">{milestone.title}</h4>
                          <p className="text-sm text-gray-500">Due: {milestone.date}</p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(milestone.status)}>
                        {milestone.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Team Members</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.team.map((member) => (
                    <div key={member.id} className="flex items-center space-x-4 p-4 border rounded-lg">
                      <div className="w-12 h-12 bg-brand-purple text-white rounded-full flex items-center justify-center font-semibold">
                        {member.avatar}
                      </div>
                      <div>
                        <h4 className="font-medium">{member.name}</h4>
                        <p className="text-sm text-gray-500">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {project.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-3 p-4 border rounded-lg">
                      <MessageSquare className="w-5 h-5 text-blue-500 mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm">{activity.action}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-gray-500">by {activity.user}</p>
                          <p className="text-xs text-gray-500">{activity.date}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
};

export default ProjectDetails;
