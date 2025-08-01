
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, Receipt, Zap } from 'lucide-react';

interface InvoiceTemplate {
  id: string;
  name: string;
  description: string;
  category: 'classic' | 'modern' | 'minimal';
  features: string[];
  preview: string;
  icon: React.ReactNode;
}

const invoiceTemplates: InvoiceTemplate[] = [
  {
    id: 'classic',
    name: 'Classic Template',
    description: 'Traditional invoice format with comprehensive details',
    category: 'classic',
    features: ['Professional Header', 'Detailed Line Items', 'Tax Calculations', 'Payment Terms'],
    preview: 'Clean, professional layout following standard invoice conventions',
    icon: <FileText className="h-5 w-5" />
  },
  {
    id: 'modern',
    name: 'Modern Template',
    description: 'Contemporary design with enhanced visual appeal',
    category: 'modern',
    features: ['Visual Branding', 'Color Coding', 'Summary Cards', 'Digital Elements'],
    preview: 'Modern aesthetic with improved readability and brand presence',
    icon: <Zap className="h-5 w-5" />
  },
  {
    id: 'minimal',
    name: 'Minimal Template',
    description: 'Simple, clean design focusing on essential information',
    category: 'minimal',
    features: ['Clean Layout', 'Essential Details', 'Easy Reading', 'Quick Processing'],
    preview: 'Streamlined format emphasizing clarity and simplicity',
    icon: <Receipt className="h-5 w-5" />
  }
];

interface InvoiceTemplatesProps {
  onSelectTemplate: (templateId: string) => void;
  selectedTemplate?: string;
}

export const InvoiceTemplates: React.FC<InvoiceTemplatesProps> = ({
  onSelectTemplate,
  selectedTemplate
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Invoice Templates</h3>
        <p className="text-sm text-muted-foreground">
          Choose the invoice format that best represents your business
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {invoiceTemplates.map((template) => (
          <Card 
            key={template.id}
            className={`cursor-pointer transition-all hover:shadow-md ${
              selectedTemplate === template.id ? 'ring-2 ring-primary' : ''
            }`}
            onClick={() => onSelectTemplate(template.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2 mb-2">
                {template.icon}
                <CardTitle className="text-base">{template.name}</CardTitle>
                <Badge variant="secondary">
                  {template.category}
                </Badge>
              </div>
              <CardDescription className="text-sm">
                {template.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <h5 className="text-xs font-medium text-muted-foreground mb-1">FEATURES</h5>
                  <ul className="text-xs space-y-1">
                    {template.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-1">
                        <div className="w-1 h-1 bg-primary rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-2 border-t">
                  <p className="text-xs text-muted-foreground">{template.preview}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};
