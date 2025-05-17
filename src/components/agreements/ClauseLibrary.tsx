
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Plus, Search, Filter, Calendar, DollarSign, MapPin } from 'lucide-react';

interface ClauseLibraryProps {
  onInsertClause: (clause: string) => void;
}

export const ClauseLibrary: React.FC<ClauseLibraryProps> = ({ onInsertClause }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(undefined);
  
  // Sample clauses organized by category
  const clauseCategories = [
    {
      id: 'duration',
      name: 'Duration & Term',
      icon: <Calendar size={16} className="mr-2 text-gray-500" />,
      clauses: [
        {
          id: 'term-1',
          title: 'Standard Term',
          content: `
1. TERM AND TERMINATION

1.1 Term. This Agreement shall commence on the Effective Date and shall continue for a period of [NUMBER] years (the "Initial Term"). 

1.2 Renewal. Unless either party provides written notice of non-renewal at least [NUMBER] days prior to the expiration of the then-current term, this Agreement shall automatically renew for successive one (1) year periods (each, a "Renewal Term").

1.3 Termination for Breach. Either party may terminate this Agreement upon written notice if the other party breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice.`
        },
        {
          id: 'term-2',
          title: 'Fixed Term with Early Termination',
          content: `
1. TERM AND TERMINATION

1.1 Term. This Agreement shall commence on the Effective Date and shall continue for a fixed period of [NUMBER] years (the "Term"), unless earlier terminated as provided herein.

1.2 Early Termination. Notwithstanding Section 1.1, either party may terminate this Agreement upon [NUMBER] days' prior written notice to the other party, subject to payment of the early termination fee set forth in Schedule A.

1.3 Termination for Cause. Either party may terminate this Agreement immediately upon written notice if the other party: (a) becomes insolvent or files for bankruptcy; (b) breaches any material term of this Agreement and fails to cure such breach within thirty (30) days after receipt of written notice; or (c) engages in any unlawful business practice related to this Agreement.`
        }
      ]
    },
    {
      id: 'territory',
      name: 'Territory',
      icon: <MapPin size={16} className="mr-2 text-gray-500" />,
      clauses: [
        {
          id: 'territory-1',
          title: 'Worldwide Territory',
          content: `
2. TERRITORY

2.1 Worldwide Rights. The rights granted under this Agreement shall extend to all countries worldwide and to all territories, possessions, and commonwealths thereof (the "Territory").

2.2 No Territorial Restrictions. Licensee may exercise the rights granted herein in any location throughout the Territory without restriction or additional payment.`
        },
        {
          id: 'territory-2',
          title: 'Limited Territory',
          content: `
2. TERRITORY

2.1 Defined Territory. The rights granted under this Agreement shall be limited to the following countries and territories: [LIST SPECIFIC COUNTRIES/REGIONS] (the "Territory").

2.2 Territorial Restrictions. Licensee shall not, directly or indirectly, exercise any of the rights granted herein outside of the Territory. Any exercise of rights outside the Territory shall require a separate written agreement between the parties.

2.3 Territory Expansion. Licensee may request to expand the Territory by providing written notice to Licensor. Any expansion of the Territory shall be at Licensor's sole discretion and subject to additional terms and fees to be mutually agreed upon in writing.`
        }
      ]
    },
    {
      id: 'royalty',
      name: 'Royalty Structure',
      icon: <DollarSign size={16} className="mr-2 text-gray-500" />,
      clauses: [
        {
          id: 'royalty-1',
          title: 'Percentage Royalty',
          content: `
3. ROYALTIES AND PAYMENTS

3.1 Royalty Rate. Licensee shall pay Licensor royalties equal to [PERCENTAGE]% of Net Receipts derived from the exploitation of the Content.

3.2 "Net Receipts" shall mean all amounts actually received by Licensee from the exploitation of the Content, less any applicable taxes, distribution fees, and third-party payment processing fees.

3.3 Payment Schedule. Royalty payments shall be made quarterly, within thirty (30) days following the end of each calendar quarter, together with a detailed accounting statement.

3.4 Audit Rights. Licensor shall have the right, upon reasonable notice and no more than once per calendar year, to examine and audit Licensee's books and records relating to the calculation of royalties due under this Agreement.`
        },
        {
          id: 'royalty-2',
          title: 'Tiered Royalty Structure',
          content: `
3. ROYALTIES AND PAYMENTS

3.1 Tiered Royalty Structure. Licensee shall pay Licensor royalties based on the following tiered structure:

   (a) For Net Receipts up to $[AMOUNT]: [PERCENTAGE_1]% of Net Receipts;
   (b) For Net Receipts from $[AMOUNT] to $[HIGHER_AMOUNT]: [PERCENTAGE_2]% of Net Receipts; and
   (c) For Net Receipts exceeding $[HIGHER_AMOUNT]: [PERCENTAGE_3]% of Net Receipts.

3.2 "Net Receipts" shall mean all amounts actually received by Licensee from the exploitation of the Content, less any applicable taxes, distribution fees not to exceed [PERCENTAGE]%, and documented third-party payment processing fees.

3.3 Minimum Guarantee. Licensee shall pay Licensor a non-refundable minimum guarantee of $[AMOUNT], recoupable against future royalties, payable as follows: [PAYMENT_SCHEDULE].`
        }
      ]
    }
  ];
  
  // Filter clauses based on search query and selected category
  const filteredCategories = clauseCategories
    .filter(category => !selectedCategory || category.id === selectedCategory)
    .map(category => ({
      ...category,
      clauses: category.clauses.filter(clause => 
        clause.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        clause.content.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }))
    .filter(category => category.clauses.length > 0);
  
  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex gap-2">
          <div className="flex flex-1 relative">
            <Search className="absolute left-2 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-500" />
            <Input 
              placeholder="Search clauses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 pl-8"
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Label className="text-xs whitespace-nowrap">Filter by:</Label>
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="h-8 text-xs">
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All Categories</SelectItem>
              {clauseCategories.map(category => (
                <SelectItem key={category.id} value={category.id}>{category.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      
      <ScrollArea className="h-[400px]">
        <Accordion type="multiple" className="w-full">
          {filteredCategories.map(category => (
            <AccordionItem value={category.id} key={category.id}>
              <AccordionTrigger className="text-sm">
                <div className="flex items-center">
                  {category.icon}
                  {category.name}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pt-2">
                  {category.clauses.map(clause => (
                    <div 
                      key={clause.id} 
                      className="border rounded-md p-3 bg-gray-50 hover:bg-gray-100 cursor-pointer"
                    >
                      <div className="flex justify-between items-start">
                        <h4 className="font-medium text-sm mb-1">{clause.title}</h4>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => onInsertClause(clause.content)}
                          className="h-6 w-6 p-0"
                        >
                          <Plus className="h-4 w-4" />
                        </Button>
                      </div>
                      <p className="text-xs text-gray-500">
                        {clause.content.substring(0, 70).trim()}...
                      </p>
                    </div>
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </ScrollArea>

      <Button className="w-full">
        <Plus size={16} className="mr-2" />
        Create Custom Clause
      </Button>
    </div>
  );
};
