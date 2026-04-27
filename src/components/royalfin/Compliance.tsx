import React, { useState } from 'react';
import { UploadDocumentModal, ViewCalendarModal, ViewFullReportModal } from './ComplianceModals';
import ComplianceResources from './ComplianceResources';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { 
  CheckCircle,
  AlertTriangle,
  FileText,
  Calendar,
  ArrowRight,
  Clock,
  Info,
  Shield,
  BookOpen
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useNavigate } from "react-router-dom";
import { toast } from '@/hooks/use-toast';

const Compliance = () => {
  const navigate = useNavigate();
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // Mock data for compliance documents
  const documents = [
    {
      id: "DOC-001",
      name: "Annual Royalty Statement Audit",
      type: "Audit Report",
      status: "Compliant",
      lastReview: "May 1, 2025",
      nextReview: "May 1, 2026",
      assignedTo: "Finance Team"
    },
    {
      id: "DOC-002",
      name: "Rights Verification Document",
      type: "Legal Document",
      status: "Pending Review",
      lastReview: "April 15, 2025",
      nextReview: "June 15, 2025",
      assignedTo: "Legal Team"
    },
    {
      id: "DOC-003",
      name: "Tax Compliance Certificate",
      type: "Tax Document",
      status: "Attention Required",
      lastReview: "March 10, 2025",
      nextReview: "June 10, 2025",
      assignedTo: "Finance Team"
    },
    {
      id: "DOC-004",
      name: "Contract Compliance Review",
      type: "Legal Review",
      status: "Compliant",
      lastReview: "April 20, 2025",
      nextReview: "July 20, 2025",
      assignedTo: "Compliance Officer"
    }
  ];

  // Mock data for compliance tasks
  const tasks = [
    {
      id: "TASK-001",
      name: "Quarterly Royalty Audit",
      dueDate: "June 30, 2025",
      priority: "High",
      status: "In Progress",
      assignedTo: "Finance Team"
    },
    {
      id: "TASK-002",
      name: "Annual Regulatory Filing",
      dueDate: "July 15, 2025",
      priority: "Medium",
      status: "Not Started",
      assignedTo: "Legal Team"
    },
    {
      id: "TASK-003",
      name: "Contract Compliance Check",
      dueDate: "June 5, 2025",
      priority: "High",
      status: "Completed",
      assignedTo: "Compliance Officer"
    }
  ];

  // Helper function for status badges
  const getStatusBadge = (status) => {
    switch (status) {
      case 'Compliant':
      case 'Completed':
        return <Badge className="bg-success/10 text-success border-success/20">{status}</Badge>;
      case 'Pending Review':
      case 'In Progress':
        return <Badge className="bg-info/10 text-info border-info/20">{status}</Badge>;
      case 'Attention Required':
      case 'Not Started':
        return <Badge className="bg-warning/10 text-warning border-warning/20">{status}</Badge>;
      default:
        return <Badge>{status}</Badge>;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Compliance Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">92%</div>
            <div className="text-xs text-muted-foreground mt-1">
              3 issues require attention
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Audit Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Up to date</div>
            <div className="text-xs text-muted-foreground mt-1">
              Last audit: May 1, 2025
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Document Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15/16</div>
            <div className="text-xs text-muted-foreground mt-1">
              Documents verified
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">
              Upcoming Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4</div>
            <div className="text-xs text-muted-foreground mt-1">
              Due in next 30 days
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="documents">
        <TabsList>
          <TabsTrigger value="documents">Compliance Documents</TabsTrigger>
          <TabsTrigger value="tasks">Compliance Tasks</TabsTrigger>
          <TabsTrigger value="audit">Audit History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="documents" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <CardTitle>Document Repository</CardTitle>
                <Button size="sm" className="bg-brand-purple hover:bg-brand-dark-purple" onClick={() => setShowUploadModal(true)}>
                  <FileText className="mr-2 h-4 w-4" />
                  Upload Document
                </Button>
              </div>
              <CardDescription>
                Manage and track compliance documentation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Document</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Review</TableHead>
                    <TableHead>Next Review</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {documents.map((doc) => (
                    <TableRow key={doc.id}>
                      <TableCell>{doc.id}</TableCell>
                      <TableCell className="font-medium">{doc.name}</TableCell>
                      <TableCell>{doc.type}</TableCell>
                      <TableCell>{getStatusBadge(doc.status)}</TableCell>
                      <TableCell>{doc.lastReview}</TableCell>
                      <TableCell>{doc.nextReview}</TableCell>
                      <TableCell>{doc.assignedTo}</TableCell>
                        <TableCell className="text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => {
                              toast({
                                title: "Opening Document",
                                description: `Opening ${doc.name} for review...`
                              });
                            }}
                          >
                            View
                            <ArrowRight className="ml-1 h-4 w-4" />
                          </Button>
                        </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="tasks" className="pt-4">
          <Card>
            <CardHeader className="pb-3">
              <div className="flex justify-between items-center">
                <CardTitle>Compliance Tasks</CardTitle>
                <Button size="sm" variant="outline" onClick={() => setShowCalendarModal(true)}>
                  <Calendar className="mr-2 h-4 w-4" />
                  View Calendar
                </Button>
              </div>
              <CardDescription>
                Manage compliance-related tasks and deadlines
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>ID</TableHead>
                    <TableHead>Task</TableHead>
                    <TableHead>Due Date</TableHead>
                    <TableHead>Priority</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Assigned To</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tasks.map((task) => (
                    <TableRow key={task.id}>
                      <TableCell>{task.id}</TableCell>
                      <TableCell className="font-medium">{task.name}</TableCell>
                      <TableCell>{task.dueDate}</TableCell>
                      <TableCell>
                        <Badge className={`${
                          task.priority === 'High' ? 'bg-destructive/10 text-destructive border-destructive/20' :
                          task.priority === 'Medium' ? 'bg-warning/10 text-warning border-warning/20' :
                          'bg-info/10 text-info border-info/20'
                        }`}>
                          {task.priority}
                        </Badge>
                      </TableCell>
                      <TableCell>{getStatusBadge(task.status)}</TableCell>
                      <TableCell>{task.assignedTo}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="sm" onClick={() => navigate(`/royalfin/compliance/task/${task.id}`)}>
                          View
                          <ArrowRight className="ml-1 h-4 w-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="audit" className="pt-4">
          <Card>
            <CardHeader>
              <CardTitle>Audit History</CardTitle>
              <CardDescription>
                Review past audit activities and findings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="border-l-4 border-success/40 pl-4 pb-6">
                  <div className="flex items-center">
                    <CheckCircle className="text-success mr-2 h-5 w-5" />
                    <h3 className="text-lg font-medium">Q1 2025 Royalty Audit</h3>
                    <Badge className="ml-3 bg-success/10 text-success border-success/20">Completed</Badge>
                  </div>
                  <p className="text-foreground mt-1 text-sm">Completed on April 15, 2025 by External Auditor</p>
                  <p className="mt-2">All royalty calculations verified with no discrepancies found. Payment schedule adheres to contract terms.</p>
                  <Button variant="outline" size="sm" className="mt-3" onClick={() => setShowReportModal(true)}>View Full Report</Button>
                </div>
                
                <div className="border-l-4 border-success/40 pl-4 pb-6">
                  <div className="flex items-center">
                    <CheckCircle className="text-success mr-2 h-5 w-5" />
                    <h3 className="text-lg font-medium">2024 Annual Compliance Review</h3>
                    <Badge className="ml-3 bg-success/10 text-success border-success/20">Completed</Badge>
                  </div>
                  <p className="text-foreground mt-1 text-sm">Completed on January 20, 2025 by Compliance Team</p>
                  <p className="mt-2">Annual review confirmed compliance with all regulatory requirements. Minor recommendations made for process improvements.</p>
                  <Button variant="outline" size="sm" className="mt-3" onClick={() => setShowReportModal(true)}>View Full Report</Button>
                </div>
                
                <div className="border-l-4 border-warning/40 pl-4">
                  <div className="flex items-center">
                    <AlertTriangle className="text-warning mr-2 h-5 w-5" />
                    <h3 className="text-lg font-medium">Q4 2024 Contract Compliance Audit</h3>
                    <Badge className="ml-3 bg-warning/10 text-warning border-warning/20">Issues Found</Badge>
                  </div>
                  <p className="text-foreground mt-1 text-sm">Completed on December 10, 2024 by Legal Team</p>
                  <p className="mt-2">Audit found minor inconsistencies in contract implementation. Recommendations provided for alignment.</p>
                  <Button variant="outline" size="sm" className="mt-3" onClick={() => setShowReportModal(true)}>View Full Report</Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Modals */}
      <UploadDocumentModal open={showUploadModal} onOpenChange={setShowUploadModal} />
      <ViewCalendarModal open={showCalendarModal} onOpenChange={setShowCalendarModal} />
      <ViewFullReportModal open={showReportModal} onOpenChange={setShowReportModal} />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <Clock className="mr-2 h-5 w-5 text-warning" />
                Upcoming Deadlines
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-warning/10 rounded-lg">
                <div>
                  <p className="font-medium">Annual Regulatory Filing</p>
                  <p className="text-sm text-foreground">Due July 15, 2025</p>
                </div>
                <Badge className="bg-warning/10 text-warning border-warning/20">30 days left</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-destructive/10 rounded-lg">
                <div>
                  <p className="font-medium">Tax Document Update</p>
                  <p className="text-sm text-foreground">Due June 5, 2025</p>
                </div>
                <Badge className="bg-destructive/10 text-destructive border-destructive/20">15 days left</Badge>
              </div>
              <div className="flex justify-between items-center p-3 bg-warning/10 rounded-lg">
                <div>
                  <p className="font-medium">Contract Review</p>
                  <p className="text-sm text-foreground">Due June 30, 2025</p>
                </div>
                <Badge className="bg-warning/10 text-warning border-warning/20">25 days left</Badge>
              </div>
            </CardContent>
          </Card>
          
          <ComplianceResources />
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center text-lg">
                <AlertTriangle className="mr-2 h-5 w-5 text-destructive" />
                Action Items
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">{/* ... rest of action items ... */}
                        <div className="flex items-center p-3 bg-destructive/10 rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">Tax Compliance Certificate Renewal</p>
                            <p className="text-sm text-destructive">Requires immediate attention</p>
                          </div>
                          <Button 
                            size="sm"
                            onClick={() => {
                              toast({
                                title: "Action Required",
                                description: "Opening action form for Tax Compliance Certificate..."
                              });
                            }}
                          >
                            Action
                          </Button>
                        </div>
                        <div className="flex items-center p-3 bg-warning/10 rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">Rights Verification Document Review</p>
                            <p className="text-sm text-warning">Pending review by legal</p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              toast({
                                title: "Reminder Sent",
                                description: "Legal team has been notified about pending review."
                              });
                            }}
                          >
                            Remind
                          </Button>
                        </div>
                        <div className="flex items-center p-3 bg-success/10 rounded-lg">
                          <div className="flex-1">
                            <p className="font-medium">Annual Audit Preparation</p>
                            <p className="text-sm text-success">On track for completion</p>
                          </div>
                          <Button 
                            variant="outline" 
                            size="sm"
                            onClick={() => {
                              toast({
                                title: "Approved",
                                description: "Annual Audit Preparation approved."
                              });
                            }}
                          >
                            Approve
                          </Button>
                        </div>
            <div className="flex items-center p-3 bg-success/10 rounded-lg">
              <div>
                <p className="font-medium">Annual Royalty Statement Distribution</p>
                <p className="text-sm text-success">Ready for approval</p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">Approve</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Compliance;
