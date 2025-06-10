
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Brain } from 'lucide-react';
import { PANDORAData } from '@/types/pandora';

interface PANDORAHeaderProps {
  data: PANDORAData;
  showAIAssistant: boolean;
  onToggleAIAssistant: () => void;
}

export const PANDORAHeader: React.FC<PANDORAHeaderProps> = ({
  data,
  showAIAssistant,
  onToggleAIAssistant
}) => {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-3xl font-bold">Multi Asset Smart Licensing Agreement (PANDORA)</h1>
        <p className="text-muted-foreground">
          Create, negotiate, and monitor complex multi-asset IP licenses with AI guidance
        </p>
      </div>
      <div className="flex items-center gap-4">
        <Badge variant={data.aiRiskScore! <= 3 ? "default" : data.aiRiskScore! <= 7 ? "secondary" : "destructive"}>
          Risk Score: {data.aiRiskScore}/10
        </Badge>
        {data.moduleStates?.performanceDashboard && (
          <Badge variant="outline" className="text-green-600">
            📊 Dashboard Active
          </Badge>
        )}
        {data.moduleStates?.auditTrail && (
          <Badge variant="outline" className="text-blue-600">
            📝 Audit Active
          </Badge>
        )}
        {data.moduleStates?.amendmentEngine && (
          <Badge variant="outline" className="text-purple-600">
            ⚙️ Amendment Active
          </Badge>
        )}
        <Button
          variant="outline"
          onClick={onToggleAIAssistant}
        >
          <Brain className="w-4 h-4 mr-2" />
          AI Assistant
        </Button>
      </div>
    </div>
  );
};
