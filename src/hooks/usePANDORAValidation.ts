
import { useCallback } from 'react';
import { pandoraValidator, ValidationError } from '@/utils/pandoraValidation';
import { PANDORAData } from '@/types/pandora';

export const usePANDORAValidation = () => {
  const validateStep = useCallback((stepNumber: number, data: PANDORAData): ValidationError[] => {
    return pandoraValidator.validateStep(stepNumber, data);
  }, []);

  const validateAllSteps = useCallback((data: PANDORAData): Record<number, ValidationError[]> => {
    return pandoraValidator.validateAllSteps(data);
  }, []);

  const calculateRiskScore = useCallback((data: PANDORAData): number => {
    return pandoraValidator.calculateRiskScore(data);
  }, []);

  const isStepValid = useCallback((stepNumber: number, data: PANDORAData): boolean => {
    const errors = validateStep(stepNumber, data);
    return errors.filter(e => e.severity === 'error').length === 0;
  }, [validateStep]);

  const getStepCompletionStatus = useCallback((stepNumber: number, data: PANDORAData) => {
    const errors = validateStep(stepNumber, data);
    const errorCount = errors.filter(e => e.severity === 'error').length;
    const warningCount = errors.filter(e => e.severity === 'warning').length;
    
    if (errorCount > 0) return 'error';
    if (warningCount > 0) return 'warning';
    return 'complete';
  }, [validateStep]);

  return {
    validateStep,
    validateAllSteps,
    calculateRiskScore,
    isStepValid,
    getStepCompletionStatus
  };
};
