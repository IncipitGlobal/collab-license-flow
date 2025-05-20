
import React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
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
import { Progress } from "@/components/ui/progress";
import {
  BookOpen,
  FileText,
  Check,
  X,
  AlertCircle,
  File,
  Upload,
  Eye,
  Clock,
  Shield,
  Folder
} from "lucide-react";
import { useToast } from '@/hooks/use-toast';

// Mock data for compliance checks
const complianceChecks = [
  {
    id: "CC-001",
    name: "Royalty Statement Accuracy",
    status: "Passed",
    lastChecked: "May 15, 2025",
    score: 100
  },
  {
    id: "CC-002",
    name: "Financial Record Keeping",
    status: "Passed",
    lastChecked: "May 12, 2025",
    score: 96
  },
  {
    id: "CC-003",
    name: "Tax Compliance",
    status: "Warning",
    lastChecked: "May 10, 2025",
    score: 81
  },
  {
    id: "CC-004",
    name: "Contract Compliance",
    status: "Passed",
    lastChecked: "May 8, 2025",
    score: 92
  },
  {
    id: "CC-005",
    name: "Rights Verification",
    status: "Failed",
    lastChecked: "May 5, 2025",
    score: 65
  }
];

// Mock data for audit documents
const auditDocuments = [
  {
    id: "DOC-001",
    name: "Q1 2025 Financial Statement",
    category: "Financial",
    dateAdded: "Apr 15, 2025",
    size: "2.4 MB"
  },
  {
    id: "DOC-002",
    name: "Tax Withholding Certificate",
    category: "Tax",
    dateAdded: "Apr 10, 2025",
    size: "1.1 MB"
  },
  {
    id: "DOC-003",
    name: "Rights Ownership Verification",
    category: "Legal",
    dateAdded: "Mar 25, 2025",
    size: "3.7 MB"
  },
  {
    id: "DOC-004",
    name: "Audit Response Letter",
    category: "Audit",
    dateAdded: "Mar 20, 2025",
    size: "0.8 MB"
  }
];

// Mock data for approval workflows
const approvalWorkflows = [
  {
    id: "WF-001",
    name: "Royalty Payment Approval",
    stage: "Finance Review",
    initiatedBy: "John Smith",
    initiatedOn: "May 12, 2025",
    status: "In Progress"
  },
  {
    id: "WF-002",
    name: "New Agreement Verification",
    stage: "Legal Review",
    initiatedBy: "Jane Doe",
    initiatedOn: "May 10, 2025",
    status: "In Progress"
  },
  {
    id: "WF-003",
    name: "Audit Response Approval",
    stage: "Complete",
    initiatedBy: "Michael Brown",
    initiatedOn: "May 5, 2025",
    status: "Completed"
  }
];

const Compliance = () => {
  const { toast } = useToast();
  
  const handleViewDocument = (docId: string, docName: string) => {
    toast({
      title: "Opening Document",
      description: `Opening ${docName} for viewing.`
    });
  };
  
  const handleUploadDocument = () => {
    toast({
      title: "Upload Document",
      description: "Document upload form opened."
    });
  };
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Passed':
        return <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">{status}</span>;
      case 'Warning':
        return <span className="px-2 py-1 rounded text-xs bg-yellow-100 text-yellow-800">{status}</span>;
      case 'Failed':
        return <span className="px-2 py-1 rounded text-xs bg-red-100 text-red-800">{status}</span>;
      case 'In Progress':
        return <span className="px-2 py-1 rounded text-xs bg-blue-100 text-blue-800">{status}</span>;
      case 'Completed':
        return <span className="px-2 py-1 rounded text-xs bg-green-100 text-green-800">{status}</span>;
      default:
        return <span className="px-2 py-1 rounded text-xs bg-gray-100 text-gray-800">{status}</span>;
    }
  };
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Passed':
        return <Check className="h-5 w-5 text-green-500" />;
      case 'Warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case 'Failed':
        return <X className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
  };
  
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Compliance Overview</CardTitle>
              <CardDescription>
                Current compliance status and checks
              </CardDescription>
            </div>
            <Button className="bg-brand-purple hover:bg-brand-dark-purple">
              <Shield className="mr-2 h-4 w-4" />
              Run Compliance Check
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-center p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center mr-4">
                  <span className="text-2xl font-bold text-green-700">87</span>
                </div>
                <div>
                  <h3 className="font-medium text-lg">Overall Compliance Score</h3>
                  <p className="text-sm text-gray-500">Last checked: May 15, 2025</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-lg font-medium text-green-600">4</div>
                  <div className="text-xs text-gray-500">Passed</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-medium text-yellow-600">1</div>
                  <div className="text-xs text-gray-500">Warning</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-medium text-red-600">1</div>
                  <div className="text-xs text-gray-500">Failed</div>
                </div>
              </div>
            </div>
            
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[50px]">Status</TableHead>
                  <TableHead>Check Name</TableHead>
                  <TableHead>Last Checked</TableHead>
                  <TableHead>Score</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {complianceChecks.map((check) => (
                  <TableRow key={check.id}>
                    <TableCell>
                      {getStatusIcon(check.status)}
                    </TableCell>
                    <TableCell className="font-medium">{check.name}</TableCell>
                    <TableCell>{check.lastChecked}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Progress value={check.score} className="h-2 w-20" />
                        <span>{check.score}%</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm">Details</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="documents">
        <TabsList>
          <TabsTrigger value="documents">Audit Documents</TabsTrigger>
          <TabsTrigger value="workflows">Approval Workflows</TabsTrigger>
        </TabsList>
        
        <TabsContent value="documents" className="pt-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Document Repository</CardTitle>
                  <CardDescription>
                    Documentation stored for audit purposes
                  </CardDescription>
                </div>
                <Button className="bg-brand-purple hover:bg-brand-dark-purple" onClick={handleUploadDocument}>
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Document
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {auditDocuments.map((doc) => (
                  <Card key={doc.id} className="hover:shadow-md transition-shadow border-none shadow-sm">
                    <CardContent className="p-4">
                      <div className="flex flex-col items-center text-center">
                        <div className="h-12 w-12 bg-gray-100 rounded-lg flex items-center justify-center mb-3">
                          <File className="h-6 w-6 text-brand-purple" />
                        </div>
                        <h3 className="font-medium text-sm mb-1 line-clamp-2">{doc.name}</h3>
                        <p className="text-xs text-gray-500 mb-2">
                          {doc.category} • {doc.size}
                        </p>
                        <p className="text-xs text-gray-500 mb-4">
                          Added: {doc.dateAdded}
                        </p>
                        <Button 
                          variant="outline" 
                          size="sm" 
                          className="w-full"
                          onClick={() => handleViewDocument(doc.id, doc.name)}
                        >
                          <Eye className="mr-2 h-4 w-4" />
                          View
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4">
              <Button variant="outline" className="ml-auto">
                <Folder className="mr-2 h-4 w-4" />
                Manage Categories
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
        
        <TabsContent value="workflows" className="pt-4">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>Approval Workflows</CardTitle>
                  <CardDescription>
                    Active and recent approval processes
                  </CardDescription>
                </div>
                <Button className="bg-brand-purple hover:bg-brand-dark-purple">
                  <BookOpen className="mr-2 h-4 w-4" />
                  New Workflow
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {approvalWorkflows.map((workflow) => (
                  <div key={workflow.id} className="flex flex-col md:flex-row justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <div className="flex items-center">
                        <Clock className="h-5 w-5 text-brand-purple mr-2" />
                        <h3 className="font-medium">{workflow.name}</h3>
                      </div>
                      <p className="text-sm text-gray-500 mt-1">
                        Initiated by {workflow.initiatedBy} on {workflow.initiatedOn}
                      </p>
                    </div>
                    <div className="mt-3 md:mt-0">
                      <div className="md:text-right mb-1">
                        <span className="text-sm font-medium">
                          Current Stage: {workflow.stage}
                        </span>
                      </div>
                      <div className="md:text-right">
                        {getStatusBadge(workflow.status)}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="border-t pt-4">
              <Button variant="outline" className="ml-auto">
                <Eye className="mr-2 h-4 w-4" />
                View All Workflows
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Compliance;
