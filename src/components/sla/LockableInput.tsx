import React, { useCallback, useRef, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { LockedFieldIndicator } from './LockedFieldIndicator';
import { useFieldLockingContext } from './FieldLockingContext';
import { cn } from '@/lib/utils';

interface LockableInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  fieldPath: string;
  as?: 'input' | 'textarea';
  textareaProps?: React.TextareaHTMLAttributes<HTMLTextAreaElement>;
}

export const LockableInput: React.FC<LockableInputProps> = ({
  fieldPath,
  as = 'input',
  className,
  textareaProps,
  disabled,
  onFocus,
  onBlur,
  ...inputProps
}) => {
  const { lockField, unlockField, isFieldLockedByOther, getFieldLocker } = useFieldLockingContext();
  const isLocked = isFieldLockedByOther(fieldPath);
  const locker = getFieldLocker(fieldPath);
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null);

  const handleFocus = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      if (!isLocked) {
        lockField(fieldPath);
      }
      if (as === 'input' && onFocus) {
        (onFocus as React.FocusEventHandler<HTMLInputElement>)(e as React.FocusEvent<HTMLInputElement>);
      }
    },
    [lockField, fieldPath, isLocked, onFocus, as]
  );

  const handleBlur = useCallback(
    (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      unlockField(fieldPath);
      if (as === 'input' && onBlur) {
        (onBlur as React.FocusEventHandler<HTMLInputElement>)(e as React.FocusEvent<HTMLInputElement>);
      }
    },
    [unlockField, fieldPath, onBlur, as]
  );

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      unlockField(fieldPath);
    };
  }, [fieldPath, unlockField]);

  const isDisabled = disabled || isLocked;

  return (
    <div className="relative">
      {isLocked && locker && (
        <LockedFieldIndicator lockerEmail={locker.email} />
      )}
      {as === 'textarea' ? (
        <Textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          className={cn(
            isLocked && 'opacity-60 cursor-not-allowed border-amber-500/50',
            className
          )}
          disabled={isDisabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...textareaProps}
        />
      ) : (
        <Input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          className={cn(
            isLocked && 'opacity-60 cursor-not-allowed border-amber-500/50',
            className
          )}
          disabled={isDisabled}
          onFocus={handleFocus}
          onBlur={handleBlur}
          {...inputProps}
        />
      )}
    </div>
  );
};
