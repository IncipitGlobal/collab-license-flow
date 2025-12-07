import React, { createContext, useContext, ReactNode } from 'react';
import { useFieldLocking } from '@/hooks/useFieldLocking';

interface FieldLock {
  fieldPath: string;
  userId: string;
  email: string;
  lockedAt: string;
}

interface FieldLockingContextType {
  lockedFields: FieldLock[];
  lockField: (fieldPath: string) => void;
  unlockField: (fieldPath: string) => void;
  isFieldLockedByOther: (fieldPath: string) => boolean;
  getFieldLocker: (fieldPath: string) => FieldLock | undefined;
}

const FieldLockingContext = createContext<FieldLockingContextType | null>(null);

interface FieldLockingProviderProps {
  children: ReactNode;
  draftId: string | null;
}

export const FieldLockingProvider: React.FC<FieldLockingProviderProps> = ({
  children,
  draftId,
}) => {
  const fieldLocking = useFieldLocking(draftId);

  return (
    <FieldLockingContext.Provider value={fieldLocking}>
      {children}
    </FieldLockingContext.Provider>
  );
};

export const useFieldLockingContext = (): FieldLockingContextType => {
  const context = useContext(FieldLockingContext);
  if (!context) {
    throw new Error('useFieldLockingContext must be used within a FieldLockingProvider');
  }
  return context;
};
