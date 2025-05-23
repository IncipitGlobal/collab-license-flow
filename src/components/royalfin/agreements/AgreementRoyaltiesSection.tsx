
import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import { RoyaltyConfig, RoyaltyRateConfig } from '../RoyaltyRateConfig';

interface AgreementRoyaltiesSectionProps {
  royaltyConfig: RoyaltyConfig;
  onConfigChange: (config: RoyaltyConfig) => void;
  onNext: () => void;
}

const AgreementRoyaltiesSection: React.FC<AgreementRoyaltiesSectionProps> = ({
  royaltyConfig,
  onConfigChange,
  onNext
}) => {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-medium">Royalty Configuration</h3>
        <p className="text-sm text-muted-foreground">Define how royalties are calculated</p>
      </div>
      
      <RoyaltyRateConfig 
        config={royaltyConfig} 
        onChange={onConfigChange} 
      />
      
      <div className="flex justify-end">
        <Button onClick={onNext} className="flex items-center">
          Next <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default AgreementRoyaltiesSection;
