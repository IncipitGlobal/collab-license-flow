import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Upload, CalendarIcon, FileText, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface UploadDocumentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const UploadDocumentModal = ({ open, onOpenChange }: UploadDocumentModalProps) => {
  const { toast } = useToast();

  const handleUpload = () => {
    toast({
      title: 'Document Uploaded',
      description: 'Your compliance document has been uploaded successfully.',
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Upload Compliance Document</DialogTitle>
          <DialogDescription>
            Add new compliance documents to the repository
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="doc-name">Document Name</Label>
            <Input id="doc-name" placeholder="Enter document name" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="doc-type">Document Type</Label>
              <Select>
                <SelectTrigger id="doc-type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="audit">Audit Report</SelectItem>
                  <SelectItem value="legal">Legal Document</SelectItem>
                  <SelectItem value="tax">Tax Document</SelectItem>
                  <SelectItem value="compliance">Compliance Certificate</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="assigned">Assigned To</Label>
              <Select>
                <SelectTrigger id="assigned">
                  <SelectValue placeholder="Select team" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="finance">Finance Team</SelectItem>
                  <SelectItem value="legal">Legal Team</SelectItem>
                  <SelectItem value="compliance">Compliance Officer</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-2">
            <Label>Upload File</Label>
            <div className="border-2 border-dashed rounded-lg p-8 text-center hover:bg-muted/40 cursor-pointer">
              <Upload className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-2 text-sm text-foreground">
                Click to upload or drag and drop
              </p>
              <p className="text-xs text-foreground">
                PDF, DOCX, or XLSX (max. 25MB)
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              placeholder="Enter any additional notes or context"
              rows={3}
            />
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleUpload} className="bg-brand-purple hover:bg-brand-dark-purple">
            Upload Document
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface ViewCalendarModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ViewCalendarModal = ({ open, onOpenChange }: ViewCalendarModalProps) => {
  const [date, setDate] = useState<Date | undefined>(new Date());

  const upcomingTasks = [
    { date: 'June 5, 2025', task: 'Contract Compliance Check', priority: 'High' },
    { date: 'June 30, 2025', task: 'Quarterly Royalty Audit', priority: 'High' },
    { date: 'July 15, 2025', task: 'Annual Regulatory Filing', priority: 'Medium' },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl">
        <DialogHeader>
          <DialogTitle>Compliance Calendar</DialogTitle>
          <DialogDescription>
            View all compliance tasks and deadlines
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-6 py-4">
          <div>
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border"
            />
          </div>
          <div className="space-y-3">
            <h3 className="font-semibold">Upcoming Tasks</h3>
            {upcomingTasks.map((task, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium">{task.task}</p>
                      <p className="text-sm text-foreground">{task.date}</p>
                    </div>
                    <Badge className={task.priority === 'High' ? 'bg-destructive/10 text-destructive' : 'bg-warning/10 text-warning'}>
                      {task.priority}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

interface ViewFullReportModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export const ViewFullReportModal = ({ open, onOpenChange }: ViewFullReportModalProps) => {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Q1 2025 Royalty Audit - Full Report</DialogTitle>
          <DialogDescription>
            Complete audit findings and recommendations
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-6 py-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <CheckCircle className="mr-2 h-5 w-5 text-success" />
                Executive Summary
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-foreground">
                The Q1 2025 royalty audit has been completed with a comprehensive review of all
                royalty calculations, payment schedules, and contract compliance. No material
                discrepancies were identified during the audit period.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Audit Scope</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-foreground">Period Covered:</span>
                <span className="font-medium">January 1 - March 31, 2025</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground">Agreements Reviewed:</span>
                <span className="font-medium">42 Active Agreements</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground">Total Royalties Audited:</span>
                <span className="font-medium">$1,247,890</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground">Payments Verified:</span>
                <span className="font-medium">126 Transactions</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Key Findings</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <CheckCircle className="mr-2 h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-medium">Calculation Accuracy</p>
                    <p className="text-sm text-foreground">
                      All royalty calculations were accurate and in compliance with contract terms
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="mr-2 h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-medium">Payment Timeliness</p>
                    <p className="text-sm text-foreground">
                      98% of payments were processed within the contractual timeframe
                    </p>
                  </div>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="mr-2 h-5 w-5 text-success mt-0.5" />
                  <div>
                    <p className="font-medium">Documentation</p>
                    <p className="text-sm text-foreground">
                      Comprehensive audit trail maintained for all transactions
                    </p>
                  </div>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recommendations</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="list-decimal list-inside space-y-2 text-foreground">
                <li>Implement automated reconciliation for high-volume agreements</li>
                <li>Enhance reporting dashboard with real-time tracking capabilities</li>
                <li>Schedule quarterly review meetings with major licensors</li>
              </ol>
            </CardContent>
          </Card>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button className="bg-brand-purple hover:bg-brand-dark-purple">
            <FileText className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
