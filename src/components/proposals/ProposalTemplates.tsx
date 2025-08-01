
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Briefcase, Palette, Crown, Zap, Building2 } from 'lucide-react';

interface Template {
  id: string;
  name: string;
  description: string;
  category: 'executive' | 'creative' | 'standard';
  features: string[];
  preview: string;
  icon: React.ReactNode;
}

const templates: Template[] = [
  {
    id: 'executive',
    name: 'Executive Template',
    description: 'Professional, minimalist design optimized for C-level presentations',
    category: 'executive',
    features: ['Executive Summary Focus', 'Financial Projections', 'Risk Assessment', 'Strategic Overview'],
    preview: 'Clean, corporate layout with emphasis on key metrics and strategic vision',
    icon: <Crown className="h-5 w-5" />
  },
  {
    id: 'creative',
    name: 'Creative Template',
    description: 'Visually engaging design for creative projects and brand partnerships',
    category: 'creative',
    features: ['Visual Storytelling', 'Brand Guidelines', 'Creative Concepts', 'Media Assets'],
    preview: 'Dynamic layout with visual elements and creative presentation style',
    icon: <Palette className="h-5 w-5" />
  },
  {
    id: 'standard',
    name: 'Standard Business',
    description: 'Versatile template for general business proposals',
    category: 'standard',
    features: ['Comprehensive Structure', 'Flexible Sections', 'Professional Format', 'Easy Customization'],
    preview: 'Traditional business proposal format with all essential sections',
    icon: <FileText className="h-5 w-5" />
  }
];

interface ProposalTemplatesProps {
  onSelectTemplate: (templateId: string) => void;
  selectedTemplate?: string;
}

export const ProposalTemplates: React.FC<ProposalTemplatesProps> = ({
  onSelectTemplate,
  selectedTemplate
}) => {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold mb-2">Choose Your Template</h3>
        <p className="text-sm text-muted-foreground">
          Select a template that best fits your proposal type and audience
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((template) => (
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
                <Badge variant={template.category === 'executive' ? 'default' : 'secondary'}>
                  {template.category === 'executive' ? 'Premium' : 'Standard'}
                </Badge>
              </div>
              <CardDescription className="text-sm">
                {template.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div>
                  <h5 className="text-xs font-medium text-muted-foreground mb-1">KEY FEATURES</h5>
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
