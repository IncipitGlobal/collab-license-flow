
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Brain, Download, Share, Settings } from 'lucide-react';
import { PANDORAData } from '@/types/pandora';
import { PANDORAAutoSaveIndicator } from './PANDORAAutoSaveIndicator';
import { PANDORAActions } from './PANDORAActions';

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
  const [activeAction, setActiveAction] = useState<'export' | 'share' | 'settings' | null>(null);

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">PANDORA Multi-Asset SLA</h1>
          <p className="text-muted-foreground">
            Advanced multi-party, multi-asset licensing agreement with AI-powered intelligence
          </p>
          <div className="flex items-center gap-2 mt-2">
            <PANDORAAutoSaveIndicator />
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Badge variant={data.aiRiskScore! <= 3 ? "default" : data.aiRiskScore! <= 7 ? "secondary" : "destructive"}>
            Risk Score: {data.aiRiskScore}/10
          </Badge>
          
          <Button variant="outline" size="sm" onClick={() => setActiveAction('export')}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          
          <Button variant="outline" size="sm" onClick={() => setActiveAction('share')}>
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>
          
          <Button variant="outline" size="sm" onClick={() => setActiveAction('settings')}>
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          
          <Button
            variant={showAIAssistant ? "default" : "outline"}
            onClick={onToggleAIAssistant}
          >
            <Brain className="w-4 h-4 mr-2" />
            AI Assistant
          </Button>
        </div>
      </div>

      <PANDORAActions 
        action={activeAction}
        onClose={() => setActiveAction(null)}
        pandoraData={data}
      />
    </>
  );
};
