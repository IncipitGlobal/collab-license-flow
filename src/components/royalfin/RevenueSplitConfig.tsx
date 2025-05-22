
import React from 'react';
import { 
  Card, 
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription
} from '@/components/ui/card';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Slider } from '@/components/ui/slider';
import { Badge } from '@/components/ui/badge';
import { PartyData } from './AdditionalPartyForm';
import { Trash } from 'lucide-react';
import { toast } from 'sonner';

interface RevenueSplitConfigProps {
  parties: PartyData[];
  onUpdateParties: (parties: PartyData[]) => void;
  onRemoveParty: (id: string) => void;
}

const getRandomColor = () => {
  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-yellow-500',
    'bg-purple-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-red-500',
    'bg-orange-500',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

export function RevenueSplitConfig({ parties, onUpdateParties, onRemoveParty }: RevenueSplitConfigProps) {
  const [partyColors] = React.useState<{[key: string]: string}>(() => {
    const colors: {[key: string]: string} = {};
    parties.forEach(party => {
      colors[party.id] = getRandomColor();
    });
    return colors;
  });
  
  const totalShares = parties.reduce((total, party) => total + (party.revenueShare || 0), 0);
  
  const handleShareChange = (id: string, value: number) => {
    const updatedParties = parties.map(party => 
      party.id === id ? { ...party, revenueShare: value } : party
    );
    
    onUpdateParties(updatedParties);
  };
  
  const handleInputChange = (id: string, value: string) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue)) return;
    
    if (numValue < 0 || numValue > 100) {
      toast.error("Share percentage must be between 0 and 100");
      return;
    }
    
    handleShareChange(id, numValue);
  };
  
  const handleEqualSplit = () => {
    if (parties.length === 0) return;
    
    const equalShare = Math.floor(100 / parties.length);
    const remainder = 100 - (equalShare * parties.length);
    
    const updatedParties = parties.map((party, index) => ({
      ...party,
      revenueShare: equalShare + (index === 0 ? remainder : 0)
    }));
    
    onUpdateParties(updatedParties);
    toast.success("Shares split equally");
  };
  
  const handleNormalizeShares = () => {
    if (parties.length === 0 || totalShares === 0) return;
    
    const factor = 100 / totalShares;
    const updatedParties = parties.map(party => ({
      ...party,
      revenueShare: Math.round((party.revenueShare || 0) * factor * 10) / 10
    }));
    
    onUpdateParties(updatedParties);
    toast.success("Shares normalized to 100%");
  };
  
  const getShareWarning = () => {
    if (totalShares < 99.9) {
      return { message: `Total is less than 100% (${totalShares.toFixed(1)}%)`, type: 'warning' };
    } else if (totalShares > 100.1) {
      return { message: `Total exceeds 100% (${totalShares.toFixed(1)}%)`, type: 'error' };
    }
    return null;
  };
  
  const warning = getShareWarning();

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Revenue Split Configuration</CardTitle>
          <CardDescription>Define how revenue is split among parties</CardDescription>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={handleEqualSplit}>
            Equal Split
          </Button>
          <Button variant="outline" size="sm" onClick={handleNormalizeShares}>
            Normalize to 100%
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {parties.length > 0 ? (
          <>
            <div className="mb-4">
              <Label className="text-sm font-medium">Distribution Preview</Label>
              <div className="h-6 w-full rounded-lg overflow-hidden flex mt-1">
                {parties.map(party => (
                  <div 
                    key={party.id}
                    className={`${partyColors[party.id]} h-full`} 
                    style={{ width: `${party.revenueShare || 0}%` }}
                    title={`${party.name}: ${party.revenueShare || 0}%`}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-xs text-muted-foreground">0%</span>
                <div className="flex items-center">
                  <span className="text-xs font-medium">{totalShares.toFixed(1)}%</span>
                  {warning && (
                    <Badge 
                      variant={warning.type === 'error' ? 'destructive' : 'outline'}
                      className="ml-2 text-xs"
                    >
                      {warning.message}
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">100%</span>
              </div>
            </div>
            
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Party</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Share (%)</TableHead>
                  <TableHead className="w-12"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {parties.map(party => (
                  <TableRow key={party.id}>
                    <TableCell className="font-medium">
                      <div className="flex items-center">
                        <div className={`w-3 h-3 rounded-full ${partyColors[party.id]} mr-2`} />
                        {party.name}
                      </div>
                    </TableCell>
                    <TableCell>{party.role}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-4">
                        <Slider
                          value={[party.revenueShare || 0]}
                          min={0}
                          max={100}
                          step={1}
                          className="max-w-40"
                          onValueChange={(values) => handleShareChange(party.id, values[0])}
                        />
                        <Input
                          type="number"
                          value={party.revenueShare || 0}
                          onChange={(e) => handleInputChange(party.id, e.target.value)}
                          className="w-16 text-right"
                          min={0}
                          max={100}
                        />
                      </div>
                    </TableCell>
                    <TableCell>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => onRemoveParty(party.id)}
                      >
                        <Trash size={16} />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </>
        ) : (
          <div className="text-center p-6 border border-dashed rounded-md">
            <p className="text-muted-foreground">No parties added yet</p>
            <p className="text-sm text-muted-foreground mt-1">
              Use the "Add Additional Party" button to add parties
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
