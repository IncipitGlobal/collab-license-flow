
import { PANDORAData } from '@/types/pandora';

export interface ValidationRule {
  field: keyof PANDORAData;
  validator: (value: any, data: PANDORAData) => string | null;
  required?: boolean;
}

export interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
}

export class PANDORAValidator {
  private rules: Record<number, ValidationRule[]> = {};

  constructor() {
    this.initializeRules();
  }

  private initializeRules() {
    // Step 1: Agreement Initialisation
    this.rules[1] = [
      {
        field: 'agreementType',
        validator: (value) => !value ? 'Agreement type is required' : null,
        required: true
      },
      {
        field: 'agreementTitle',
        validator: (value) => !value ? 'Agreement title is required' : null,
        required: true
      },
      {
        field: 'effectiveDate',
        validator: (value) => {
          if (!value) return 'Effective date is required';
          const date = new Date(value);
          if (date < new Date()) return 'Effective date cannot be in the past';
          return null;
        },
        required: true
      },
      {
        field: 'terminationDate',
        validator: (value, data) => {
          if (!value) return 'Termination date is required';
          if (data.effectiveDate && new Date(value) <= new Date(data.effectiveDate)) {
            return 'Termination date must be after effective date';
          }
          return null;
        },
        required: true
      }
    ];

    // Step 2: Entity Management
    this.rules[2] = [
      {
        field: 'parties',
        validator: (value) => {
          if (!value || value.length < 2) return 'At least 2 parties are required';
          
          const totalRevenue = value.reduce((sum: number, party: any) => sum + (party.revenueShare || 0), 0);
          if (Math.abs(totalRevenue - 100) > 0.01) {
            return 'Revenue shares must total 100%';
          }
          
          const hasLicensor = value.some((party: any) => party.role === 'licensor');
          const hasLicensee = value.some((party: any) => party.role === 'licensee');
          if (!hasLicensor || !hasLicensee) {
            return 'Must have at least one licensor and one licensee';
          }
          
          return null;
        },
        required: true
      }
    ];

    // Step 3: IP Asset Management
    this.rules[3] = [
      {
        field: 'assets',
        validator: (value) => {
          if (!value || value.length === 0) return 'At least one asset is required';
          
          for (const asset of value) {
            if (!asset.name) return 'All assets must have a name';
            if (!asset.type) return 'All assets must have a type';
            if (!asset.file && !asset.hash) return 'All assets must have a file or hash';
          }
          
          return null;
        },
        required: true
      }
    ];

    // Step 5: Financial Terms
    this.rules[5] = [
      {
        field: 'royaltyRate',
        validator: (value) => {
          if (value === undefined || value === null) return 'Royalty rate is required';
          if (value < 0 || value > 50) return 'Royalty rate must be between 0% and 50%';
          return null;
        },
        required: true
      }
    ];
  }

  validateStep(stepNumber: number, data: PANDORAData): ValidationError[] {
    const stepRules = this.rules[stepNumber] || [];
    const errors: ValidationError[] = [];

    for (const rule of stepRules) {
      const value = data[rule.field];
      const error = rule.validator(value, data);
      
      if (error) {
        errors.push({
          field: rule.field as string,
          message: error,
          severity: rule.required ? 'error' : 'warning'
        });
      }
    }

    return errors;
  }

  validateAllSteps(data: PANDORAData): Record<number, ValidationError[]> {
    const allErrors: Record<number, ValidationError[]> = {};
    
    for (const stepNumber of Object.keys(this.rules).map(Number)) {
      const stepErrors = this.validateStep(stepNumber, data);
      if (stepErrors.length > 0) {
        allErrors[stepNumber] = stepErrors;
      }
    }
    
    return allErrors;
  }

  calculateRiskScore(data: PANDORAData): number {
    let riskScore = 0;
    const allErrors = this.validateAllSteps(data);
    
    // Base risk from validation errors
    Object.values(allErrors).forEach(errors => {
      errors.forEach(error => {
        riskScore += error.severity === 'error' ? 2 : 1;
      });
    });

    // Additional risk factors
    if (data.royaltyRate && data.royaltyRate > 25) riskScore += 2;
    if (data.territories && data.territories.length > 10) riskScore += 1;
    if (data.assets && data.assets.length > 5) riskScore += 1;
    if (data.parties && data.parties.some(p => p.role === 'influencer' && !p.channels?.length)) riskScore += 2;

    return Math.min(10, riskScore);
  }
}

export const pandoraValidator = new PANDORAValidator();
