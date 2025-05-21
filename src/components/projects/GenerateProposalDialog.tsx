
import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { FileText, Download, CheckCircle } from 'lucide-react';

interface GenerateProposalDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  projectId: number;
}

const GenerateProposalDialog: React.FC<GenerateProposalDialogProps> = ({ open, onOpenChange, projectId }) => {
  const [proposalType, setProposalType] = useState('standard');
  const [includeFinancials, setIncludeFinancials] = useState(true);
  const [includeTimeline, setIncludeTimeline] = useState(true);
  const [includeTeam, setIncludeTeam] = useState(true);
  const [format, setFormat] = useState('pdf');
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setGenerating(true);

    // Simulate proposal generation
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
      
      toast({
        title: "Proposal Generated",
        description: "Your proposal has been successfully generated.",
      });
    }, 2000);
  };

  const handleDownload = () => {
    toast({
      title: "Downloading Proposal",
      description: "Your proposal is being downloaded.",
    });
    onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setProposalType('standard');
    setIncludeFinancials(true);
    setIncludeTimeline(true);
    setIncludeTeam(true);
    setFormat('pdf');
    setGenerating(false);
    setGenerated(false);
  };

  return (
    <Dialog open={open} onOpenChange={(value) => {
      if (!value) resetForm();
      onOpenChange(value);
    }}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Generate Project Proposal</DialogTitle>
          <DialogDescription>
            Create a professional proposal document for your project.
          </DialogDescription>
        </DialogHeader>
        {!generated ? (
          <form onSubmit={handleGenerate}>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="proposal-type">Proposal Type</Label>
                <Select value={proposalType} onValueChange={setProposalType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select proposal type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="standard">Standard Proposal</SelectItem>
                    <SelectItem value="detailed">Detailed Proposal</SelectItem>
                    <SelectItem value="executive">Executive Summary</SelectItem>
                    <SelectItem value="financial">Financial Focus</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              
              <div className="grid gap-4">
                <Label>Include Sections</Label>
                <div className="flex items-center space-x-2">
                  <Checkbox id="financials" checked={includeFinancials} onCheckedChange={(checked) => setIncludeFinancials(!!checked)} />
                  <label htmlFor="financials" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Financial Projections
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="timeline" checked={includeTimeline} onCheckedChange={(checked) => setIncludeTimeline(!!checked)} />
                  <label htmlFor="timeline" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Project Timeline
                  </label>
                </div>
                <div className="flex items-center space-x-2">
                  <Checkbox id="team" checked={includeTeam} onCheckedChange={(checked) => setIncludeTeam(!!checked)} />
                  <label htmlFor="team" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    Team Information
                  </label>
                </div>
              </div>
              
              <div className="grid gap-2">
                <Label htmlFor="format">Output Format</Label>
                <Select value={format} onValueChange={setFormat}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pdf">PDF Document</SelectItem>
                    <SelectItem value="docx">Word Document</SelectItem>
                    <SelectItem value="pptx">PowerPoint Presentation</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                Cancel
              </Button>
              <Button 
                disabled={generating} 
                type="submit" 
                className="bg-brand-purple hover:bg-brand-dark-purple"
              >
                {generating ? (
                  <>Generating...</>
                ) : (
                  <>
                    <FileText className="mr-2 h-4 w-4" />
                    Generate Proposal
                  </>
                )}
              </Button>
            </DialogFooter>
          </form>
        ) : (
          <div className="py-4">
            <div className="flex flex-col items-center justify-center gap-4 py-8">
              <div className="h-16 w-16 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-semibold">Proposal Ready!</h3>
              <p className="text-center text-muted-foreground">
                Your project proposal has been successfully generated and is ready to download.
              </p>
            </div>
            <DialogFooter className="mt-4">
              <Button variant="outline" type="button" onClick={() => onOpenChange(false)}>
                Close
              </Button>
              <Button 
                onClick={handleDownload} 
                className="bg-brand-purple hover:bg-brand-dark-purple"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Proposal
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default GenerateProposalDialog;
