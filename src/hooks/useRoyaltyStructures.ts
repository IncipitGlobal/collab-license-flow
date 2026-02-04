import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface RoyaltyStructure {
  id: string;
  user_id: string;
  name: string;
  description?: string;
  structure_type: string;
  base_rate: number;
  minimum_guarantee?: number;
  payment_frequency?: string;
  territories: any[];
  tiers: any[];
  conditions: any;
  metadata: any;
  is_template: boolean;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface CreateRoyaltyStructureInput {
  name: string;
  description?: string;
  structure_type?: string;
  base_rate: number;
  minimum_guarantee?: number;
  payment_frequency?: string;
  territories?: any[];
  tiers?: any[];
  conditions?: any;
  metadata?: any;
  is_template?: boolean;
}

export const useRoyaltyStructures = () => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: structures = [], isLoading, error, refetch } = useQuery({
    queryKey: ['royalty-structures', user?.id],
    queryFn: async () => {
      if (!user?.id) return [];
      
      const { data, error } = await supabase
        .from('royalty_structures')
        .select('*')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (error) throw error;
      return data as RoyaltyStructure[];
    },
    enabled: !!user?.id
  });

  const createStructure = useMutation({
    mutationFn: async (input: CreateRoyaltyStructureInput) => {
      if (!user?.id) throw new Error('Not authenticated');

      const { data, error } = await supabase
        .from('royalty_structures')
        .insert({
          user_id: user.id,
          name: input.name,
          description: input.description,
          structure_type: input.structure_type || 'standard',
          base_rate: input.base_rate,
          minimum_guarantee: input.minimum_guarantee || 0,
          payment_frequency: input.payment_frequency || 'quarterly',
          territories: input.territories || [],
          tiers: input.tiers || [],
          conditions: input.conditions || {},
          metadata: input.metadata || {},
          is_template: input.is_template || false
        })
        .select()
        .single();

      if (error) throw error;
      return data as RoyaltyStructure;
    },
    onSuccess: (structure) => {
      queryClient.invalidateQueries({ queryKey: ['royalty-structures'] });
      toast({
        title: "Structure Created",
        description: `"${structure.name}" has been created successfully.`
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const updateStructure = useMutation({
    mutationFn: async ({ id, ...updates }: Partial<RoyaltyStructure> & { id: string }) => {
      const { data, error } = await supabase
        .from('royalty_structures')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      return data as RoyaltyStructure;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['royalty-structures'] });
      toast({
        title: "Structure Updated",
        description: "Changes have been saved."
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  const deleteStructure = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from('royalty_structures')
        .delete()
        .eq('id', id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['royalty-structures'] });
      toast({
        title: "Structure Deleted",
        description: "The royalty structure has been removed."
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: error.message,
        variant: "destructive"
      });
    }
  });

  return {
    structures,
    isLoading,
    error,
    refetch,
    createStructure,
    updateStructure,
    deleteStructure
  };
};
