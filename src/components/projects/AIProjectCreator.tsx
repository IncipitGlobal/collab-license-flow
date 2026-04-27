import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Progress } from '@/components/ui/progress';
 import { Brain, Sparkles, Clock, Users, Target, Lightbulb, CheckCircle, Calendar, Info } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
 import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
 import { Calendar as CalendarComponent } from '@/components/ui/calendar';
 import { format } from 'date-fns';
 import { cn } from '@/lib/utils';
 import { Alert, AlertDescription } from '@/components/ui/alert';

interface AIProjectCreatorProps {
  onProjectCreated?: (projectData: any) => void;
}

const AIProjectCreator = ({ onProjectCreated }: AIProjectCreatorProps) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    projectType: '',
    industry: '',
    budget: '',
    timeline: '',
    teamSize: '',
    primaryGoal: '',
    targetMarket: '',
    riskTolerance: '',
    innovationLevel: '',
    complianceRequirements: [],
    description: '',
     specificNeeds: '',
     startDate: undefined as Date | undefined,
     endDate: undefined as Date | undefined
  });

  const { toast } = useToast();
  const navigate = useNavigate();

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleComplianceChange = (requirement: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      complianceRequirements: checked 
        ? [...prev.complianceRequirements, requirement]
        : prev.complianceRequirements.filter(req => req !== requirement)
    }));
  };

  const generateProject = async () => {
    setIsProcessing(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    const generatedProject = {
      id: Date.now(), // Use timestamp for unique ID
      title: `AI-Generated ${formData.projectType} Project`,
      description: formData.description || `Intelligent ${formData.projectType.toLowerCase()} project designed for ${formData.industry} industry`,
      type: formData.projectType,
      industry: formData.industry,
      budget: formData.budget,
      timeline: formData.timeline,
      teamSize: parseInt(formData.teamSize) || 5,
      progress: 0,
      team: ["AI", "Lead", "Dev"],
      tags: [formData.industry, formData.projectType, "AI-Generated"],
      status: "Planning",
       startDate: formData.startDate ? format(formData.startDate, 'yyyy-MM-dd') : format(new Date(), 'yyyy-MM-dd'),
       dueDate: formData.endDate ? format(formData.endDate, 'yyyy-MM-dd') : "2025-12-31",
      milestones: generateMilestones(),
      tasks: generateTasks(),
      aiInsights: generateAIInsights(),
      automations: generateAutomations()
    };

    setIsProcessing(false);
    
    // Store the project in localStorage for persistence
    const existingProjects = JSON.parse(localStorage.getItem('projects') || '[]');
    const updatedProjects = [...existingProjects, generatedProject];
    localStorage.setItem('projects', JSON.stringify(updatedProjects));
    
    toast({
      title: "AI Project Created & Published! 🎉",
      description: `Your ${formData.projectType} project has been intelligently designed and published to your project list.`,
    });

    if (onProjectCreated) {
      onProjectCreated(generatedProject);
    }

    // Navigate to the new project with a shorter delay
    setTimeout(() => {
      navigate(`/project-details/${generatedProject.id}`, { state: { project: generatedProject } });
    }, 800);
  };

  const generateMilestones = () => {
    const baseMilestones = {
      'Co-branded Drop': [
        { name: 'Brand Partnership Agreement', dueDate: '2025-09-15', progress: 0 },
        { name: 'Product Design & Development', dueDate: '2025-10-30', progress: 0 },
        { name: 'Marketing Campaign Launch', dueDate: '2025-11-15', progress: 0 },
        { name: 'Product Launch Event', dueDate: '2025-12-01', progress: 0 }
      ],
      'Retail Event': [
        { name: 'Venue Booking & Contracts', dueDate: '2025-09-20', progress: 0 },
        { name: 'Vendor & Partner Coordination', dueDate: '2025-10-15', progress: 0 },
        { name: 'Marketing & Promotion', dueDate: '2025-11-01', progress: 0 },
        { name: 'Event Execution', dueDate: '2025-11-30', progress: 0 }
      ],
      'Licensing Deal': [
        { name: 'IP Assessment & Valuation', dueDate: '2025-09-10', progress: 0 },
        { name: 'Legal Framework & Contracts', dueDate: '2025-10-15', progress: 0 },
        { name: 'Partner Negotiation', dueDate: '2025-11-01', progress: 0 },
        { name: 'Deal Finalization', dueDate: '2025-11-30', progress: 0 }
      ],
      'Museum Exhibition': [
        { name: 'Concept Development', dueDate: '2025-09-30', progress: 0 },
        { name: 'Artifact Acquisition', dueDate: '2025-11-15', progress: 0 },
        { name: 'Exhibition Design', dueDate: '2025-12-20', progress: 0 },
        { name: 'Public Opening', dueDate: '2026-01-15', progress: 0 }
      ],
      'Tourism Experience': [
        { name: 'Market Research', dueDate: '2025-10-01', progress: 0 },
        { name: 'Experience Design', dueDate: '2025-11-15', progress: 0 },
        { name: 'Partner Network', dueDate: '2025-12-01', progress: 0 },
        { name: 'Launch Campaign', dueDate: '2026-01-01', progress: 0 }
      ],
      'Art Installation': [
        { name: 'Concept Development', dueDate: '2025-10-15', progress: 0 },
        { name: 'Site Selection', dueDate: '2025-11-01', progress: 0 },
        { name: 'Artist Collaboration', dueDate: '2025-12-15', progress: 0 },
        { name: 'Public Installation', dueDate: '2026-01-30', progress: 0 }
      ],
      'Book Publishing': [
        { name: 'Manuscript Review', dueDate: '2025-10-01', progress: 0 },
        { name: 'Editorial Process', dueDate: '2025-11-30', progress: 0 },
        { name: 'Design & Layout', dueDate: '2025-12-31', progress: 0 },
        { name: 'Distribution Launch', dueDate: '2026-02-15', progress: 0 }
      ]
    };
    
    return baseMilestones[formData.projectType as keyof typeof baseMilestones] || [];
  };

  const generateTasks = () => {
    return [
      { id: 1, title: 'Initial stakeholder meeting', status: 'pending', assignee: 'Project Lead' },
      { id: 2, title: 'Market research and analysis', status: 'pending', assignee: 'Research Team' },
      { id: 3, title: 'Risk assessment review', status: 'pending', assignee: 'Risk Manager' },
      { id: 4, title: 'Budget allocation planning', status: 'pending', assignee: 'Finance' }
    ];
  };

  const generateAIInsights = () => {
    return [
      `Based on ${formData.industry} industry trends, consider focusing on digital transformation initiatives`,
      `Your ${formData.budget} budget is well-aligned with similar ${formData.projectType} projects`,
      `The ${formData.timeline} timeline allows for proper risk mitigation and quality assurance`,
      `Recommended team composition: 40% technical, 30% business, 30% creative roles`
    ];
  };

  const generateAutomations = () => {
    return [
      { name: 'Milestone Progress Tracking', trigger: 'Task completion', action: 'Update progress dashboard' },
      { name: 'Budget Alert System', trigger: 'Budget threshold', action: 'Notify finance team' },
      { name: 'Team Notification Hub', trigger: 'Status change', action: 'Send team updates' },
      { name: 'Compliance Monitoring', trigger: 'Deadline approach', action: 'Generate compliance reports' }
    ];
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Brain className="mx-auto h-12 w-12 text-brand-purple mb-4" />
              <h3 className="text-xl font-semibold mb-2">Project Foundation</h3>
              <p className="text-foreground">Let's start by understanding your project type and industry</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="projectType">Project Type</Label>
                <RadioGroup 
                  value={formData.projectType} 
                  onValueChange={(value) => handleInputChange('projectType', value)}
                  className="grid grid-cols-1 gap-3 mt-2"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40">
                    <RadioGroupItem value="Co-branded Drop" id="cobrand" />
                    <Label htmlFor="cobrand" className="flex-1 cursor-pointer">
                      <div className="font-medium">Co-branded Drop</div>
                      <div className="text-sm text-foreground">Joint product launch with partner brands</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40">
                    <RadioGroupItem value="Retail Event" id="retail" />
                    <Label htmlFor="retail" className="flex-1 cursor-pointer">
                      <div className="font-medium">Retail Event</div>
                      <div className="text-sm text-foreground">Physical or virtual retail experience</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40">
                    <RadioGroupItem value="Licensing Deal" id="licensing" />
                    <Label htmlFor="licensing" className="flex-1 cursor-pointer">
                      <div className="font-medium">Licensing Deal</div>
                      <div className="text-sm text-foreground">IP licensing and partnership agreements</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40">
                    <RadioGroupItem value="Museum Exhibition" id="museum" />
                    <Label htmlFor="museum" className="flex-1 cursor-pointer">
                      <div className="font-medium">Museum Exhibition</div>
                      <div className="text-sm text-foreground">Cultural exhibitions and educational programs</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40">
                    <RadioGroupItem value="Tourism Experience" id="tourism" />
                    <Label htmlFor="tourism" className="flex-1 cursor-pointer">
                      <div className="font-medium">Tourism Experience</div>
                      <div className="text-sm text-foreground">Travel experiences and destination management</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40">
                    <RadioGroupItem value="Art Installation" id="art" />
                    <Label htmlFor="art" className="flex-1 cursor-pointer">
                      <div className="font-medium">Art Installation</div>
                      <div className="text-sm text-foreground">Public art projects and creative installations</div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40">
                    <RadioGroupItem value="Book Publishing" id="publishing" />
                    <Label htmlFor="publishing" className="flex-1 cursor-pointer">
                      <div className="font-medium">Book Publishing</div>
                      <div className="text-sm text-foreground">Editorial and publishing workflows</div>
                    </Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="industry">Industry</Label>
                <Select value={formData.industry} onValueChange={(value) => handleInputChange('industry', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select your industry" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="entertainment">Entertainment & Media</SelectItem>
                    <SelectItem value="fashion">Fashion & Apparel</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="food">Food & Beverage</SelectItem>
                    <SelectItem value="automotive">Automotive</SelectItem>
                    <SelectItem value="healthcare">Healthcare</SelectItem>
                    <SelectItem value="retail">Retail & E-commerce</SelectItem>
                    <SelectItem value="sports">Sports & Fitness</SelectItem>
                    <SelectItem value="museum">Museum & Cultural</SelectItem>
                    <SelectItem value="tourism">Tourism & Travel</SelectItem>
                    <SelectItem value="arts">Arts & Creative</SelectItem>
                    <SelectItem value="publishing">Publishing & Media</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Target className="mx-auto h-12 w-12 text-brand-purple mb-4" />
              <h3 className="text-xl font-semibold mb-2">Project Scope</h3>
              <p className="text-foreground">Define your budget, timeline, and team requirements</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="budget">Budget Range</Label>
                <Select value={formData.budget} onValueChange={(value) => handleInputChange('budget', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select budget range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="<50k">Under $50,000</SelectItem>
                    <SelectItem value="50k-100k">$50,000 - $100,000</SelectItem>
                    <SelectItem value="100k-250k">$100,000 - $250,000</SelectItem>
                    <SelectItem value="250k-500k">$250,000 - $500,000</SelectItem>
                    <SelectItem value="500k+">$500,000+</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="timeline">Project Timeline</Label>
                <Select value={formData.timeline} onValueChange={(value) => handleInputChange('timeline', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select timeline" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1-3 months">1-3 months</SelectItem>
                    <SelectItem value="3-6 months">3-6 months</SelectItem>
                    <SelectItem value="6-12 months">6-12 months</SelectItem>
                    <SelectItem value="12+ months">12+ months</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="teamSize">Team Size</Label>
                <Select value={formData.teamSize} onValueChange={(value) => handleInputChange('teamSize', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select team size" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2-5">2-5 people</SelectItem>
                    <SelectItem value="5-10">5-10 people</SelectItem>
                    <SelectItem value="10-20">10-20 people</SelectItem>
                    <SelectItem value="20+">20+ people</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="primaryGoal">Primary Goal</Label>
                <Select value={formData.primaryGoal} onValueChange={(value) => handleInputChange('primaryGoal', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select primary goal" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="revenue">Revenue Generation</SelectItem>
                    <SelectItem value="brand">Brand Awareness</SelectItem>
                    <SelectItem value="market">Market Expansion</SelectItem>
                    <SelectItem value="innovation">Innovation & R&D</SelectItem>
                    <SelectItem value="efficiency">Operational Efficiency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <Lightbulb className="mx-auto h-12 w-12 text-brand-purple mb-4" />
              <h3 className="text-xl font-semibold mb-2">Strategic Preferences</h3>
              <p className="text-foreground">Help us tailor the project to your specific needs</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="targetMarket">Target Market</Label>
                <Select value={formData.targetMarket} onValueChange={(value) => handleInputChange('targetMarket', value)}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select target market" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="b2b">B2B (Business to Business)</SelectItem>
                    <SelectItem value="b2c">B2C (Business to Consumer)</SelectItem>
                    <SelectItem value="b2b2c">B2B2C (Business to Business to Consumer)</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                    <SelectItem value="startup">Startup/SMB</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                <RadioGroup 
                  value={formData.riskTolerance} 
                  onValueChange={(value) => handleInputChange('riskTolerance', value)}
                  className="grid grid-cols-3 gap-3 mt-2"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40 text-center">
                    <RadioGroupItem value="conservative" id="conservative" className="mx-auto" />
                    <Label htmlFor="conservative" className="cursor-pointer text-sm">Conservative</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40 text-center">
                    <RadioGroupItem value="moderate" id="moderate" className="mx-auto" />
                    <Label htmlFor="moderate" className="cursor-pointer text-sm">Moderate</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40 text-center">
                    <RadioGroupItem value="aggressive" id="aggressive" className="mx-auto" />
                    <Label htmlFor="aggressive" className="cursor-pointer text-sm">Aggressive</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="innovationLevel">Innovation Level</Label>
                <RadioGroup 
                  value={formData.innovationLevel} 
                  onValueChange={(value) => handleInputChange('innovationLevel', value)}
                  className="grid grid-cols-3 gap-3 mt-2"
                >
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40 text-center">
                    <RadioGroupItem value="incremental" id="incremental" className="mx-auto" />
                    <Label htmlFor="incremental" className="cursor-pointer text-sm">Incremental</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40 text-center">
                    <RadioGroupItem value="breakthrough" id="breakthrough" className="mx-auto" />
                    <Label htmlFor="breakthrough" className="cursor-pointer text-sm">Breakthrough</Label>
                  </div>
                  <div className="flex items-center space-x-2 p-3 border rounded-lg hover:bg-muted/40 text-center">
                    <RadioGroupItem value="disruptive" id="disruptive" className="mx-auto" />
                    <Label htmlFor="disruptive" className="cursor-pointer text-sm">Disruptive</Label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label className="text-base font-medium mb-3 block">Compliance Requirements</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'GDPR/Privacy',
                    'SOX Compliance',
                    'ISO Standards',
                    'Industry Regulations',
                    'Security Certifications',
                    'Financial Auditing'
                  ].map((requirement) => (
                    <div key={requirement} className="flex items-center space-x-2">
                      <Checkbox
                        id={requirement}
                        checked={formData.complianceRequirements.includes(requirement)}
                        onCheckedChange={(checked) => handleComplianceChange(requirement, checked as boolean)}
                      />
                      <Label htmlFor={requirement} className="text-sm cursor-pointer">
                        {requirement}
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircle className="mx-auto h-12 w-12 text-brand-purple mb-4" />
              <h3 className="text-xl font-semibold mb-2">Final Details</h3>
              <p className="text-foreground">Add any specific requirements or additional context</p>
            </div>
            
            <div className="space-y-4">
               <Alert className="bg-muted/50 border-primary/20">
                 <Info className="h-4 w-4" />
                 <AlertDescription className="text-sm">
                   <strong>How to fill this form:</strong> Provide detailed information to help our AI generate a better project plan. 
                   Project Description requires at least <strong>20 characters</strong>.
                 </AlertDescription>
               </Alert>
 
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div>
                   <Label htmlFor="startDate">Project Start Date</Label>
                   <Popover>
                     <PopoverTrigger asChild>
                       <Button
                         variant="outline"
                         className={cn(
                           "w-full justify-start text-left font-normal mt-1",
                           !formData.startDate && "text-muted-foreground"
                         )}
                       >
                         <Calendar className="mr-2 h-4 w-4" />
                         {formData.startDate ? format(formData.startDate, "PPP") : "Select start date"}
                       </Button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0" align="start">
                       <CalendarComponent
                         mode="single"
                         selected={formData.startDate}
                         onSelect={(date) => handleInputChange('startDate', date)}
                         initialFocus
                       />
                     </PopoverContent>
                   </Popover>
                 </div>
 
                 <div>
                   <Label htmlFor="endDate">Project End Date</Label>
                   <Popover>
                     <PopoverTrigger asChild>
                       <Button
                         variant="outline"
                         className={cn(
                           "w-full justify-start text-left font-normal mt-1",
                           !formData.endDate && "text-muted-foreground"
                         )}
                       >
                         <Calendar className="mr-2 h-4 w-4" />
                         {formData.endDate ? format(formData.endDate, "PPP") : "Select end date"}
                       </Button>
                     </PopoverTrigger>
                     <PopoverContent className="w-auto p-0" align="start">
                       <CalendarComponent
                         mode="single"
                         selected={formData.endDate}
                         onSelect={(date) => handleInputChange('endDate', date)}
                         disabled={(date) => formData.startDate ? date < formData.startDate : false}
                         initialFocus
                       />
                     </PopoverContent>
                   </Popover>
                 </div>
               </div>
 
              <div>
                 <Label htmlFor="description">
                   Project Description
                   <span className="text-xs text-muted-foreground ml-2">
                     ({formData.description.length}/20 min characters)
                   </span>
                 </Label>
                <Textarea
                  id="description"
                  placeholder="Provide a brief description of your project objectives and vision..."
                  value={formData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  rows={4}
                   className={cn(
                     formData.description.length > 0 && formData.description.length < 20 && "border-warning/40"
                   )}
                />
                 {formData.description.length > 0 && formData.description.length < 20 && (
                   <p className="text-xs text-warning mt-1">
                     Please enter at least 20 characters ({20 - formData.description.length} more needed)
                   </p>
                 )}
              </div>

              <div>
                 <Label htmlFor="specificNeeds">
                   Specific Needs or Constraints
                   <span className="text-xs text-muted-foreground ml-2">(Optional)</span>
                 </Label>
                <Textarea
                  id="specificNeeds"
                  placeholder="Any specific requirements, constraints, or considerations we should know about..."
                  value={formData.specificNeeds}
                  onChange={(e) => handleInputChange('specificNeeds', e.target.value)}
                  rows={3}
                />
              </div>

              <Card className="bg-info/10 border-info/20">
                <CardContent className="pt-6">
                  <div className="flex items-start space-x-3">
                    <Sparkles className="h-5 w-5 text-info mt-0.5" />
                    <div>
                      <h4 className="font-medium text-info mb-1">AI Project Generation</h4>
                      <p className="text-sm text-info">
                        Our AI will analyze your responses and create a customized project plan with:
                      </p>
                      <ul className="text-sm text-info mt-2 space-y-1">
                        <li>• Intelligent milestones based on your industry and timeline</li>
                        <li>• Recommended team structure and roles</li>
                        <li>• Automated workflow triggers and notifications</li>
                        <li>• Risk assessment and mitigation strategies</li>
                        <li>• Budget allocation suggestions</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.projectType && formData.industry;
      case 2:
        return formData.budget && formData.timeline && formData.teamSize && formData.primaryGoal;
      case 3:
        return formData.targetMarket && formData.riskTolerance && formData.innovationLevel;
      case 4:
         return formData.description.length >= 20;
      default:
        return false;
    }
  };

  if (isProcessing) {
    return (
      <Card className="w-full max-w-2xl mx-auto">
        <CardContent className="pt-6">
          <div className="text-center space-y-4">
            <div className="animate-spin mx-auto">
              <Brain className="h-16 w-16 text-brand-purple" />
            </div>
            <h3 className="text-xl font-semibold">AI is creating your project...</h3>
            <p className="text-foreground">
              Our intelligent system is analyzing your requirements and generating a customized project plan.
            </p>
            <div className="space-y-2">
              <div className="text-sm text-foreground">Analyzing project requirements...</div>
              <Progress value={66} className="w-full" />
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6 text-brand-purple" />
            AI Project Creator
          </CardTitle>
          <Badge variant="outline" className="bg-brand-purple/10 text-brand-purple">
            Step {currentStep} of {totalSteps}
          </Badge>
        </div>
        <div className="w-full bg-muted rounded-full h-2">
          <div 
            className="bg-brand-purple h-2 rounded-full transition-all duration-300" 
            style={{ width: `${progress}%` }}
          />
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {renderStep()}

        <div className="flex justify-between pt-6 border-t">
          <Button
            variant="outline"
            onClick={() => setCurrentStep(prev => prev - 1)}
            disabled={currentStep === 1}
          >
            Previous
          </Button>
          
          {currentStep < totalSteps ? (
            <Button
              onClick={() => setCurrentStep(prev => prev + 1)}
              disabled={!canProceed()}
              className="bg-brand-purple hover:bg-brand-dark-purple"
            >
              Next
            </Button>
          ) : (
            <Button
              onClick={generateProject}
              disabled={!canProceed()}
              className="bg-brand-purple hover:bg-brand-dark-purple"
            >
              <Sparkles className="h-4 w-4 mr-2" />
              Generate Project
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default AIProjectCreator;