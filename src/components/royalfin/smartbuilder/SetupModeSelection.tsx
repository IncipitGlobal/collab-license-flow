
import React, { useState } from 'react';
import { AgreementData, AgreementMode, AgreementType } from '@/pages/RoyaltySmartBuilder';
import { 
  RadioGroup,
  RadioGroupItem 
} from '@/components/ui/radio-group';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import * as z from 'zod';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { 
  UserCircle, 
  Users, 
  FileText, 
  CheckCircle 
} from 'lucide-react';

const setupSchema = z.object({
  mode: z.enum(['solo', 'collaborative', 'template'], {
    required_error: "Please select a creation mode",
  }),
  agreementType: z.enum(['exclusive', 'non-exclusive', 'co-exclusive'], {
    required_error: "Please select an agreement type",
  }),
  collaborationSettings: z.object({
    realTimeEditing: z.boolean().optional(),
    approvalWorkflow: z.enum(['sequential', 'parallel']).optional(),
    trackChanges: z.boolean().optional(),
  }).optional(),
  versionControl: z.object({
    enabled: z.boolean().optional(),
    majorVersions: z.boolean().optional(),
  }).optional(),
});

interface SetupModeSelectionProps {
  data: AgreementData;
  updateData: (data: Partial<AgreementData>) => void;
  onComplete: () => void;
}

const SetupModeSelection = ({ data, updateData, onComplete }: SetupModeSelectionProps) => {
  const [selectedMode, setSelectedMode] = useState<AgreementMode>(data.mode || 'solo');
  
  const form = useForm<z.infer<typeof setupSchema>>({
    resolver: zodResolver(setupSchema),
    defaultValues: {
      mode: data.mode || 'solo',
      agreementType: data.agreementType || 'non-exclusive',
      collaborationSettings: data.collaborationSettings || {
        realTimeEditing: true,
        approvalWorkflow: 'sequential',
        trackChanges: true,
      },
      versionControl: data.versionControl || {
        enabled: true,
        majorVersions: true,
      },
    },
  });

  const onSubmit = (values: z.infer<typeof setupSchema>) => {
    updateData(values);
    onComplete();
  };

  const handleModeSelect = (mode: AgreementMode) => {
    setSelectedMode(mode);
    form.setValue('mode', mode);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div>
          <h3 className="text-lg font-medium mb-4">Agreement Creation Mode</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card 
              className={`cursor-pointer border-2 ${selectedMode === 'solo' ? 'border-primary' : 'border-muted'}`} 
              onClick={() => handleModeSelect('solo')}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <UserCircle className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-medium">Solo Mode</h4>
                  <p className="text-sm text-muted-foreground">
                    Create the agreement independently as the licensor
                  </p>
                  {selectedMode === 'solo' && (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card 
              className={`cursor-pointer border-2 ${selectedMode === 'collaborative' ? 'border-primary' : 'border-muted'}`} 
              onClick={() => handleModeSelect('collaborative')}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Users className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-medium">Collaborative Mode</h4>
                  <p className="text-sm text-muted-foreground">
                    Create the agreement with licensee participation
                  </p>
                  {selectedMode === 'collaborative' && (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Card 
              className={`cursor-pointer border-2 ${selectedMode === 'template' ? 'border-primary' : 'border-muted'}`} 
              onClick={() => handleModeSelect('template')}
            >
              <CardContent className="p-6">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-medium">Template Mode</h4>
                  <p className="text-sm text-muted-foreground">
                    Start from an existing agreement template
                  </p>
                  {selectedMode === 'template' && (
                    <CheckCircle className="h-5 w-5 text-primary" />
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        
        <FormField
          control={form.control}
          name="agreementType"
          render={({ field }) => (
            <FormItem className="space-y-1">
              <FormLabel>Agreement Type</FormLabel>
              <FormDescription>
                Select the type of licensing agreement
              </FormDescription>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  value={field.value}
                  className="flex flex-col space-y-1"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="exclusive" id="exclusive" />
                    <Label htmlFor="exclusive">Exclusive - Licensee has sole rights to the IP</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="non-exclusive" id="non-exclusive" />
                    <Label htmlFor="non-exclusive">Non-Exclusive - Multiple licensees can use the IP</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="co-exclusive" id="co-exclusive" />
                    <Label htmlFor="co-exclusive">Co-Exclusive - Limited set of licensees with special rights</Label>
                  </div>
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {selectedMode === 'collaborative' && (
          <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
            <h4 className="font-medium">Collaboration Settings</h4>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="realTimeEditing" 
                checked={form.watch('collaborationSettings.realTimeEditing')}
                onCheckedChange={(checked) => 
                  form.setValue('collaborationSettings.realTimeEditing', checked === true)
                }
              />
              <Label htmlFor="realTimeEditing">Enable real-time collaborative editing</Label>
            </div>
            
            <div>
              <Label className="mb-2 block">Approval Workflow</Label>
              <RadioGroup
                value={form.watch('collaborationSettings.approvalWorkflow')}
                onValueChange={(value) => 
                  form.setValue('collaborationSettings.approvalWorkflow', value as 'sequential' | 'parallel')
                }
                className="flex flex-col space-y-1"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="sequential" id="sequential" />
                  <Label htmlFor="sequential">Sequential (one party at a time)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="parallel" id="parallel" />
                  <Label htmlFor="parallel">Parallel (all parties simultaneously)</Label>
                </div>
              </RadioGroup>
            </div>
            
            <div className="flex items-center space-x-2">
              <Checkbox 
                id="trackChanges" 
                checked={form.watch('collaborationSettings.trackChanges')}
                onCheckedChange={(checked) => 
                  form.setValue('collaborationSettings.trackChanges', checked === true)
                }
              />
              <Label htmlFor="trackChanges">Track changes and edits</Label>
            </div>
          </div>
        )}
        
        <div className="space-y-4 p-4 bg-muted/20 rounded-lg">
          <h4 className="font-medium">Document Version Control</h4>
          
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="versionControl" 
              checked={form.watch('versionControl.enabled')}
              onCheckedChange={(checked) => 
                form.setValue('versionControl.enabled', checked === true)
              }
            />
            <Label htmlFor="versionControl">Enable version control</Label>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="majorVersions" 
              checked={form.watch('versionControl.majorVersions')}
              onCheckedChange={(checked) => 
                form.setValue('versionControl.majorVersions', checked === true)
              }
            />
            <Label htmlFor="majorVersions">Track major versions only</Label>
          </div>
        </div>
        
        <div className="flex justify-end">
          <Button type="submit">
            Save and Continue
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default SetupModeSelection;
