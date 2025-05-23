
import React from 'react';
import { Button } from '@/components/ui/button';
import { Plus, ChevronRight } from 'lucide-react';
import { PartyData } from '../AdditionalPartyForm';
import { RevenueSplitConfig } from '../RevenueSplitConfig';

interface AgreementPartiesSectionProps {
  parties: PartyData[];
  onAddParty: () => void;
  onUpdateParties: (parties: PartyData[]) => void;
  onRemoveParty: (id: string) => void;
  onNext: () => void;
}

const AgreementPartiesSection: React.FC<AgreementPartiesSectionProps> = ({
  parties,
  onAddParty,
  onUpdateParties,
  onRemoveParty,
  onNext
}) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">Parties Involved</h3>
          <p className="text-sm text-muted-foreground">Add all parties involved in this royalty agreement</p>
        </div>
        <Button onClick={onAddParty} className="flex items-center">
          <Plus size={16} className="mr-1" />
          Add Additional Party
        </Button>
      </div>
      
      <RevenueSplitConfig 
        parties={parties}
        onUpdateParties={onUpdateParties}
        onRemoveParty={onRemoveParty}
      />

      <div className="flex justify-end mt-6">
        <Button onClick={onNext} className="flex items-center">
          Next <ChevronRight size={16} className="ml-1" />
        </Button>
      </div>
    </div>
  );
};

export default AgreementPartiesSection;
