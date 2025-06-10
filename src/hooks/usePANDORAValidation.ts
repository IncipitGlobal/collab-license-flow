
import { PANDORAData } from '@/types/pandora';

export const usePANDORAValidation = () => {
  const validateStep = (stepNumber: number, data: PANDORAData): string[] => {
    const errors: string[] = [];
    
    switch (stepNumber) {
      case 1:
        if (!data.agreementType) errors.push('Agreement type is required');
        if (!data.agreementTitle) errors.push('Agreement title is required');
        if (!data.effectiveDate) errors.push('Effective date is required');
        if (!data.terminationDate) errors.push('Termination date is required');
        if (!data.licensingDescription) errors.push('Licensing description is required');
        break;
      case 2:
        if (!data.parties || data.parties.length < 2) {
          errors.push('At least 2 parties are required');
        }
        if (data.parties) {
          const totalRevenue = data.parties.reduce((sum, party) => sum + party.revenueShare, 0);
          if (Math.abs(totalRevenue - 100) > 0.01) {
            errors.push('Revenue shares must total 100%');
          }
          data.parties.forEach((party, index) => {
            if (!party.country) errors.push(`Party ${index + 1}: Country is required`);
            if (!party.fullAddress) errors.push(`Party ${index + 1}: Full address is required`);
          });
        }
        break;
      case 3:
        if (!data.assets || data.assets.length === 0) {
          errors.push('At least one IP asset is required');
        }
        break;
      case 4:
        if (!data.territories || data.territories.length === 0) {
          errors.push('At least one territory must be selected');
        }
        break;
      case 5:
        if (!data.royaltyRate) errors.push('Base royalty rate is required');
        if (!data.currency) errors.push('Currency selection is required');
        break;
      case 6:
        if (!data.paymentFrequency) errors.push('Payment frequency is required');
        break;
    }

    return errors;
  };

  return { validateStep };
};
