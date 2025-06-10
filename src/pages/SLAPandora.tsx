
import React, { useState } from 'react';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Globe } from 'lucide-react';
import { toast } from 'sonner';
import { PANDORASteps } from '@/components/sla-pandora/PANDORASteps';
import { PANDORAAIAssistant } from '@/components/sla-pandora/PANDORAAIAssistant';
import { PANDORAStepRenderer } from '@/components/sla-pandora/PANDORAStepRenderer';
import { PANDORAHeader } from '@/components/sla-pandora/PANDORAHeader';
import { PANDORAPostTokenizationModules } from '@/components/sla-pandora/PANDORAPostTokenizationModules';
import { useStepManagement } from '@/hooks/useStepManagement';
import { usePANDORAData } from '@/hooks/usePANDORAData';
import { stepDefinitions } from '@/config/pandoraSteps';

const SLAPandora: React.FC = () => {
  const { data, updateData } = usePANDORAData();
  const { currentStep, setCurrentStep, nextStep, prevStep } = useStepManagement(18);

  const completionPercentage = (data.completedSteps.length / data.totalSteps) * 100;
  const isTokenizationComplete = data.completedSteps.includes('step16');

  return (
    <Layout>
      <div className="max-w-7xl mx-auto p-6 space-y-6">
        <PANDORAHeader 
          completionPercentage={completionPercentage}
          completedSteps={data.completedSteps.length}
          totalSteps={data.totalSteps}
        />

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1">
            <PANDORASteps 
              steps={stepDefinitions}
              currentStep={currentStep}
              completedSteps={data.completedSteps}
              onStepClick={setCurrentStep}
              moduleStates={data.moduleStates}
            />

            {isTokenizationComplete && (
              <PANDORAPostTokenizationModules />
            )}
          </div>

          <div className="lg:col-span-2 space-y-6">
            <PANDORAStepRenderer 
              currentStep={currentStep}
              data={data}
              updateData={updateData}
            />

            <Card>
              <CardContent className="pt-6">
                <div className="flex justify-between">
                  <Button 
                    variant="outline" 
                    onClick={prevStep}
                    disabled={currentStep === 1}
                  >
                    Previous Step
                  </Button>
                  <Button 
                    onClick={nextStep}
                    disabled={currentStep === data.totalSteps}
                    className="bg-blue-600 hover:bg-blue-700"
                  >
                    {currentStep === data.totalSteps ? 'Complete Agreement' : 'Next Step'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-1">
            <PANDORAAIAssistant 
              pandoraData={data} 
              currentStep={currentStep} 
              onSuggestionApply={(suggestion) => {
                console.log('AI suggestion applied:', suggestion);
                toast.success('AI suggestion applied');
              }}
            />
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default SLAPandora;
