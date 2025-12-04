export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      agreement_metrics: {
        Row: {
          agreement_id: string | null
          id: string
          metric_name: string
          metric_value: number
          recorded_at: string | null
          source: string | null
        }
        Insert: {
          agreement_id?: string | null
          id?: string
          metric_name: string
          metric_value: number
          recorded_at?: string | null
          source?: string | null
        }
        Update: {
          agreement_id?: string | null
          id?: string
          metric_name?: string
          metric_value?: number
          recorded_at?: string | null
          source?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "agreement_metrics_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "sla_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      condition_checks: {
        Row: {
          actual_value: number | null
          agreement_id: string | null
          check_time: string | null
          condition_id: string | null
          expected_value: number | null
          id: string
          metadata: Json | null
          status: string | null
        }
        Insert: {
          actual_value?: number | null
          agreement_id?: string | null
          check_time?: string | null
          condition_id?: string | null
          expected_value?: number | null
          id?: string
          metadata?: Json | null
          status?: string | null
        }
        Update: {
          actual_value?: number | null
          agreement_id?: string | null
          check_time?: string | null
          condition_id?: string | null
          expected_value?: number | null
          id?: string
          metadata?: Json | null
          status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "condition_checks_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "sla_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "condition_checks_condition_id_fkey"
            columns: ["condition_id"]
            isOneToOne: false
            referencedRelation: "sla_conditions"
            referencedColumns: ["id"]
          },
        ]
      }
      escalation_history: {
        Row: {
          escalated_at: string
          escalated_to: string
          escalation_level: number
          id: string
          notification_sent: boolean
          rule_id: string
          violation_id: string
        }
        Insert: {
          escalated_at?: string
          escalated_to: string
          escalation_level: number
          id?: string
          notification_sent?: boolean
          rule_id: string
          violation_id: string
        }
        Update: {
          escalated_at?: string
          escalated_to?: string
          escalation_level?: number
          id?: string
          notification_sent?: boolean
          rule_id?: string
          violation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "escalation_history_rule_id_fkey"
            columns: ["rule_id"]
            isOneToOne: false
            referencedRelation: "escalation_rules"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "escalation_history_violation_id_fkey"
            columns: ["violation_id"]
            isOneToOne: false
            referencedRelation: "sla_violations"
            referencedColumns: ["id"]
          },
        ]
      }
      escalation_rules: {
        Row: {
          created_at: string
          escalation_email: string
          escalation_level: number
          id: string
          is_active: boolean
          name: string
          severity_trigger: string
          timeout_hours: number
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          escalation_email: string
          escalation_level?: number
          id?: string
          is_active?: boolean
          name: string
          severity_trigger?: string
          timeout_hours?: number
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          escalation_email?: string
          escalation_level?: number
          id?: string
          is_active?: boolean
          name?: string
          severity_trigger?: string
          timeout_hours?: number
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      notification_delivery: {
        Row: {
          attempt_count: number
          channel: string
          created_at: string
          error_message: string | null
          id: string
          last_attempt_at: string | null
          max_attempts: number
          metadata: Json | null
          next_retry_at: string | null
          notification_id: string | null
          recipient: string
          status: string
          updated_at: string
        }
        Insert: {
          attempt_count?: number
          channel: string
          created_at?: string
          error_message?: string | null
          id?: string
          last_attempt_at?: string | null
          max_attempts?: number
          metadata?: Json | null
          next_retry_at?: string | null
          notification_id?: string | null
          recipient: string
          status?: string
          updated_at?: string
        }
        Update: {
          attempt_count?: number
          channel?: string
          created_at?: string
          error_message?: string | null
          id?: string
          last_attempt_at?: string | null
          max_attempts?: number
          metadata?: Json | null
          next_retry_at?: string | null
          notification_id?: string | null
          recipient?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_delivery_notification_id_fkey"
            columns: ["notification_id"]
            isOneToOne: false
            referencedRelation: "notification_history"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_history: {
        Row: {
          created_at: string
          delivery_status: string
          id: string
          message: string
          read: boolean
          read_at: string | null
          related_agreement_id: string | null
          related_violation_id: string | null
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          delivery_status?: string
          id?: string
          message: string
          read?: boolean
          read_at?: string | null
          related_agreement_id?: string | null
          related_violation_id?: string | null
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          delivery_status?: string
          id?: string
          message?: string
          read?: boolean
          read_at?: string | null
          related_agreement_id?: string | null
          related_violation_id?: string | null
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notification_history_related_agreement_id_fkey"
            columns: ["related_agreement_id"]
            isOneToOne: false
            referencedRelation: "sla_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notification_history_related_violation_id_fkey"
            columns: ["related_violation_id"]
            isOneToOne: false
            referencedRelation: "sla_violations"
            referencedColumns: ["id"]
          },
        ]
      }
      notification_preferences: {
        Row: {
          created_at: string
          critical_violations_enabled: boolean
          email_enabled: boolean
          frequency_limit: string
          id: string
          material_violations_enabled: boolean
          minor_violations_enabled: boolean
          quiet_hours_enabled: boolean
          quiet_hours_end: string | null
          quiet_hours_start: string | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          critical_violations_enabled?: boolean
          email_enabled?: boolean
          frequency_limit?: string
          id?: string
          material_violations_enabled?: boolean
          minor_violations_enabled?: boolean
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          critical_violations_enabled?: boolean
          email_enabled?: boolean
          frequency_limit?: string
          id?: string
          material_violations_enabled?: boolean
          minor_violations_enabled?: boolean
          quiet_hours_enabled?: boolean
          quiet_hours_end?: string | null
          quiet_hours_start?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      sla_agreements: {
        Row: {
          agreement_data: Json
          agreement_hash: string | null
          created_at: string | null
          id: string
          last_checked_at: string | null
          status: string | null
          updated_at: string | null
          user_id: string | null
        }
        Insert: {
          agreement_data: Json
          agreement_hash?: string | null
          created_at?: string | null
          id?: string
          last_checked_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          agreement_data?: Json
          agreement_hash?: string | null
          created_at?: string | null
          id?: string
          last_checked_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
      sla_conditions: {
        Row: {
          agreement_id: string | null
          check_frequency: string | null
          condition_config: Json
          condition_type: string
          created_at: string | null
          id: string
          is_active: boolean | null
        }
        Insert: {
          agreement_id?: string | null
          check_frequency?: string | null
          condition_config: Json
          condition_type: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
        }
        Update: {
          agreement_id?: string | null
          check_frequency?: string | null
          condition_config?: Json
          condition_type?: string
          created_at?: string | null
          id?: string
          is_active?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "sla_conditions_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "sla_agreements"
            referencedColumns: ["id"]
          },
        ]
      }
      sla_violations: {
        Row: {
          agreement_id: string | null
          condition_id: string | null
          detected_at: string | null
          id: string
          is_resolved: boolean | null
          remediation_deadline: string | null
          resolved_at: string | null
          severity: string | null
          violation_description: string
        }
        Insert: {
          agreement_id?: string | null
          condition_id?: string | null
          detected_at?: string | null
          id?: string
          is_resolved?: boolean | null
          remediation_deadline?: string | null
          resolved_at?: string | null
          severity?: string | null
          violation_description: string
        }
        Update: {
          agreement_id?: string | null
          condition_id?: string | null
          detected_at?: string | null
          id?: string
          is_resolved?: boolean | null
          remediation_deadline?: string | null
          resolved_at?: string | null
          severity?: string | null
          violation_description?: string
        }
        Relationships: [
          {
            foreignKeyName: "sla_violations_agreement_id_fkey"
            columns: ["agreement_id"]
            isOneToOne: false
            referencedRelation: "sla_agreements"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sla_violations_condition_id_fkey"
            columns: ["condition_id"]
            isOneToOne: false
            referencedRelation: "sla_conditions"
            referencedColumns: ["id"]
          },
        ]
      }
      violation_resolutions: {
        Row: {
          approval_chain: Json | null
          created_at: string
          documentation_url: string | null
          id: string
          resolution_notes: string | null
          resolution_type: string
          reviewed_at: string | null
          reviewed_by: string | null
          status: string
          submitted_at: string
          submitted_by: string
          updated_at: string
          violation_id: string
        }
        Insert: {
          approval_chain?: Json | null
          created_at?: string
          documentation_url?: string | null
          id?: string
          resolution_notes?: string | null
          resolution_type: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          submitted_by: string
          updated_at?: string
          violation_id: string
        }
        Update: {
          approval_chain?: Json | null
          created_at?: string
          documentation_url?: string | null
          id?: string
          resolution_notes?: string | null
          resolution_type?: string
          reviewed_at?: string | null
          reviewed_by?: string | null
          status?: string
          submitted_at?: string
          submitted_by?: string
          updated_at?: string
          violation_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "violation_resolutions_violation_id_fkey"
            columns: ["violation_id"]
            isOneToOne: false
            referencedRelation: "sla_violations"
            referencedColumns: ["id"]
          },
        ]
      }
      webhook_configurations: {
        Row: {
          created_at: string
          headers: Json | null
          id: string
          is_active: boolean
          name: string
          severity_filter: string[] | null
          updated_at: string
          user_id: string
          webhook_type: string
          webhook_url: string
        }
        Insert: {
          created_at?: string
          headers?: Json | null
          id?: string
          is_active?: boolean
          name: string
          severity_filter?: string[] | null
          updated_at?: string
          user_id: string
          webhook_type: string
          webhook_url: string
        }
        Update: {
          created_at?: string
          headers?: Json | null
          id?: string
          is_active?: boolean
          name?: string
          severity_filter?: string[] | null
          updated_at?: string
          user_id?: string
          webhook_type?: string
          webhook_url?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
