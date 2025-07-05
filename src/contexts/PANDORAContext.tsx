
import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { PANDORAData } from '@/types/pandora';

interface PANDORAState extends PANDORAData {
  isLoading: boolean;
  lastSaved: Date | null;
  unsavedChanges: boolean;
}

type PANDORAAction = 
  | { type: 'UPDATE_DATA'; payload: Partial<PANDORAData> }
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'MARK_SAVED' }
  | { type: 'MARK_UNSAVED' }
  | { type: 'RESET_STATE' };

const initialState: PANDORAState = {
  completedSteps: [],
  validationErrors: {},
  aiRiskScore: 5,
  aiSuggestions: [],
  moduleStates: {
    performanceDashboard: false,
    auditTrail: false,
    amendmentEngine: false
  },
  isLoading: false,
  lastSaved: null,
  unsavedChanges: false
};

const pandoraReducer = (state: PANDORAState, action: PANDORAAction): PANDORAState => {
  switch (action.type) {
    case 'UPDATE_DATA':
      return {
        ...state,
        ...action.payload,
        unsavedChanges: true
      };
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      };
    case 'MARK_SAVED':
      return {
        ...state,
        lastSaved: new Date(),
        unsavedChanges: false
      };
    case 'MARK_UNSAVED':
      return {
        ...state,
        unsavedChanges: true
      };
    case 'RESET_STATE':
      return initialState;
    default:
      return state;
  }
};

interface PANDORAContextType {
  state: PANDORAState;
  updateData: (data: Partial<PANDORAData>) => void;
  setLoading: (loading: boolean) => void;
  markSaved: () => void;
  markUnsaved: () => void;
  resetState: () => void;
}

const PANDORAContext = createContext<PANDORAContextType | undefined>(undefined);

export const PANDORAProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(pandoraReducer, initialState);

  const updateData = (data: Partial<PANDORAData>) => {
    dispatch({ type: 'UPDATE_DATA', payload: data });
  };

  const setLoading = (loading: boolean) => {
    dispatch({ type: 'SET_LOADING', payload: loading });
  };

  const markSaved = () => {
    dispatch({ type: 'MARK_SAVED' });
  };

  const markUnsaved = () => {
    dispatch({ type: 'MARK_UNSAVED' });
  };

  const resetState = () => {
    dispatch({ type: 'RESET_STATE' });
  };

  return (
    <PANDORAContext.Provider value={{
      state,
      updateData,
      setLoading,
      markSaved,
      markUnsaved,
      resetState
    }}>
      {children}
    </PANDORAContext.Provider>
  );
};

export const usePANDORA = () => {
  const context = useContext(PANDORAContext);
  if (context === undefined) {
    throw new Error('usePANDORA must be used within a PANDORAProvider');
  }
  return context;
};
