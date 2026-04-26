import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

export interface RoyaltyVersion {
  id: string;
  structure_id: string;
  version: number;
  version_data: any;
  change_summary: string | null;
  changed_by: string;
  created_at: string;
}

export const useRoyaltyVersionControl = (structureId?: string) => {
  const { user } = useAuth();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const queryEnabled = !!structureId && !!user?.id;
  const { data: versions = [], isLoading: queryLoading } = useQuery({
    queryKey: ['royalty-versions', structureId],
    queryFn: async () => {
      if (!structureId || !user?.id) return [];

      const { data, error } = await supabase
        .from('royalty_structure_versions')
        .select('*')
        .eq('structure_id', structureId)
        .order('version', { ascending: false });

      if (error) throw error;
      return data as RoyaltyVersion[];
    },
    enabled: queryEnabled
  });
  const isLoading = queryEnabled && queryLoading;

  const createVersion = useMutation({
    mutationFn: async ({
      structureId,
      versionData,
      changeSummary
    }: {
      structureId: string;
      versionData: any;
      changeSummary?: string;
    }) => {
      if (!user?.id) throw new Error('Not authenticated');

      // Get the latest version number
      const { data: existing } = await supabase
        .from('royalty_structure_versions')
        .select('version')
        .eq('structure_id', structureId)
        .order('version', { ascending: false })
        .limit(1);

      const nextVersion = (existing?.[0]?.version || 0) + 1;

      const { data, error } = await supabase
        .from('royalty_structure_versions')
        .insert({
          structure_id: structureId,
          version: nextVersion,
          version_data: versionData,
          change_summary: changeSummary,
          changed_by: user.id
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['royalty-versions'] });
      toast({
        title: "Version Saved",
        description: "A new version has been created for this structure."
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

  const restoreVersion = useMutation({
    mutationFn: async (versionId: string) => {
      if (!user?.id) throw new Error('Not authenticated');

      // Get the version data
      const { data: version, error: fetchError } = await supabase
        .from('royalty_structure_versions')
        .select('*')
        .eq('id', versionId)
        .single();

      if (fetchError) throw fetchError;

      // Update the structure with version data (cast to proper type)
      const versionData = version.version_data as Record<string, unknown>;
      const { error: updateError } = await supabase
        .from('royalty_structures')
        .update(versionData as any)
        .eq('id', version.structure_id);

      if (updateError) throw updateError;

      // Create a new version for the restore
      await createVersion.mutateAsync({
        structureId: version.structure_id,
        versionData: version.version_data,
        changeSummary: `Restored from version ${version.version}`
      });

      return version;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['royalty-structures'] });
      toast({
        title: "Version Restored",
        description: "The structure has been restored to the selected version."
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

  const compareVersions = (v1: RoyaltyVersion, v2: RoyaltyVersion) => {
    const changes: { field: string; oldValue: any; newValue: any }[] = [];
    
    const compare = (obj1: any, obj2: any, path = '') => {
      const keys = new Set([...Object.keys(obj1 || {}), ...Object.keys(obj2 || {})]);
      
      keys.forEach(key => {
        const newPath = path ? `${path}.${key}` : key;
        const val1 = obj1?.[key];
        const val2 = obj2?.[key];
        
        if (typeof val1 === 'object' && typeof val2 === 'object' && val1 && val2) {
          if (Array.isArray(val1) && Array.isArray(val2)) {
            if (JSON.stringify(val1) !== JSON.stringify(val2)) {
              changes.push({ field: newPath, oldValue: val1, newValue: val2 });
            }
          } else {
            compare(val1, val2, newPath);
          }
        } else if (val1 !== val2) {
          changes.push({ field: newPath, oldValue: val1, newValue: val2 });
        }
      });
    };

    compare(v1.version_data, v2.version_data);
    return changes;
  };

  return {
    versions,
    isLoading,
    createVersion,
    restoreVersion,
    compareVersions
  };
};
