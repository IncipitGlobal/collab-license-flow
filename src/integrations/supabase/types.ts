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
      ai_advisor_feedback: {
        Row: {
          analysis_type: string
          created_at: string
          feedback_rating: number | null
          feedback_text: string | null
          id: string
          model_used: string
          project_id: string | null
          recommendation_category: string
          recommendation_content: Json
          updated_at: string
          user_id: string
          was_applied: boolean | null
        }
        Insert: {
          analysis_type: string
          created_at?: string
          feedback_rating?: number | null
          feedback_text?: string | null
          id?: string
          model_used?: string
          project_id?: string | null
          recommendation_category: string
          recommendation_content: Json
          updated_at?: string
          user_id: string
          was_applied?: boolean | null
        }
        Update: {
          analysis_type?: string
          created_at?: string
          feedback_rating?: number | null
          feedback_text?: string | null
          id?: string
          model_used?: string
          project_id?: string | null
          recommendation_category?: string
          recommendation_content?: Json
          updated_at?: string
          user_id?: string
          was_applied?: boolean | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_advisor_feedback_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      analytics_anomalies: {
        Row: {
          acknowledged_at: string | null
          actual_value: number | null
          anomaly_type: string
          created_at: string
          description: string
          deviation_percentage: number | null
          expected_value: number | null
          id: string
          is_acknowledged: boolean | null
          metric_name: string
          project_id: string | null
          severity: string
          user_id: string
        }
        Insert: {
          acknowledged_at?: string | null
          actual_value?: number | null
          anomaly_type: string
          created_at?: string
          description: string
          deviation_percentage?: number | null
          expected_value?: number | null
          id?: string
          is_acknowledged?: boolean | null
          metric_name: string
          project_id?: string | null
          severity?: string
          user_id: string
        }
        Update: {
          acknowledged_at?: string | null
          actual_value?: number | null
          anomaly_type?: string
          created_at?: string
          description?: string
          deviation_percentage?: number | null
          expected_value?: number | null
          id?: string
          is_acknowledged?: boolean | null
          metric_name?: string
          project_id?: string | null
          severity?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "analytics_anomalies_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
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
      copyright_registry: {
        Row: {
          author: string | null
          content_hash: string | null
          created_at: string
          description: string | null
          id: string
          jurisdiction: string | null
          metadata: Json | null
          registration_date: string | null
          registration_number: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
          work_type: string
        }
        Insert: {
          author?: string | null
          content_hash?: string | null
          created_at?: string
          description?: string | null
          id?: string
          jurisdiction?: string | null
          metadata?: Json | null
          registration_date?: string | null
          registration_number?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
          work_type?: string
        }
        Update: {
          author?: string | null
          content_hash?: string | null
          created_at?: string
          description?: string | null
          id?: string
          jurisdiction?: string | null
          metadata?: Json | null
          registration_date?: string | null
          registration_number?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
          work_type?: string
        }
        Relationships: []
      }
      dashboard_layouts: {
        Row: {
          chart_settings: Json
          created_at: string
          id: string
          is_default: boolean | null
          layout_config: Json
          name: string
          updated_at: string
          user_id: string
        }
        Insert: {
          chart_settings?: Json
          created_at?: string
          id?: string
          is_default?: boolean | null
          layout_config?: Json
          name?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          chart_settings?: Json
          created_at?: string
          id?: string
          is_default?: boolean | null
          layout_config?: Json
          name?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      draft_approvals: {
        Row: {
          approved_at: string | null
          created_at: string
          draft_id: string
          id: string
          participant_id: string
          rejection_reason: string | null
          status: string
          updated_at: string
        }
        Insert: {
          approved_at?: string | null
          created_at?: string
          draft_id: string
          id?: string
          participant_id: string
          rejection_reason?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          approved_at?: string | null
          created_at?: string
          draft_id?: string
          id?: string
          participant_id?: string
          rejection_reason?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "draft_approvals_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "sla_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_approvals_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "sla_draft_participants"
            referencedColumns: ["id"]
          },
        ]
      }
      draft_signatures: {
        Row: {
          created_at: string
          draft_id: string
          id: string
          ip_address: string | null
          participant_id: string | null
          signature_data: string
          signature_type: string
          signed_at: string
          user_agent: string | null
          user_id: string
        }
        Insert: {
          created_at?: string
          draft_id: string
          id?: string
          ip_address?: string | null
          participant_id?: string | null
          signature_data: string
          signature_type?: string
          signed_at?: string
          user_agent?: string | null
          user_id: string
        }
        Update: {
          created_at?: string
          draft_id?: string
          id?: string
          ip_address?: string | null
          participant_id?: string | null
          signature_data?: string
          signature_type?: string
          signed_at?: string
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "draft_signatures_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "sla_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "draft_signatures_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "sla_draft_participants"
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
      kanban_labels: {
        Row: {
          color: string
          created_at: string
          id: string
          name: string
          user_id: string
        }
        Insert: {
          color?: string
          created_at?: string
          id?: string
          name: string
          user_id: string
        }
        Update: {
          color?: string
          created_at?: string
          id?: string
          name?: string
          user_id?: string
        }
        Relationships: []
      }
      kanban_task_attachments: {
        Row: {
          created_at: string
          file_name: string
          id: string
          mime_type: string | null
          size_bytes: number | null
          storage_path: string
          task_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          file_name: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          file_name?: string
          id?: string
          mime_type?: string | null
          size_bytes?: number | null
          storage_path?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kanban_task_attachments_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "kanban_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      kanban_task_labels: {
        Row: {
          created_at: string
          label_id: string
          task_id: string
          user_id: string
        }
        Insert: {
          created_at?: string
          label_id: string
          task_id: string
          user_id: string
        }
        Update: {
          created_at?: string
          label_id?: string
          task_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "kanban_task_labels_label_id_fkey"
            columns: ["label_id"]
            isOneToOne: false
            referencedRelation: "kanban_labels"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "kanban_task_labels_task_id_fkey"
            columns: ["task_id"]
            isOneToOne: false
            referencedRelation: "kanban_tasks"
            referencedColumns: ["id"]
          },
        ]
      }
      kanban_tasks: {
        Row: {
          assignee_id: string | null
          created_at: string
          deadline: string | null
          description: string | null
          id: string
          position: number
          project_id: string | null
          stage: string
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          assignee_id?: string | null
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          position?: number
          project_id?: string | null
          stage?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          assignee_id?: string | null
          created_at?: string
          deadline?: string | null
          description?: string | null
          id?: string
          position?: number
          project_id?: string | null
          stage?: string
          title?: string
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
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          email: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          email?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      project_analytics: {
        Row: {
          analysis_type: string
          confidence_score: number | null
          created_at: string
          id: string
          insights: Json
          project_id: string | null
          recommendations: Json | null
          user_id: string
        }
        Insert: {
          analysis_type: string
          confidence_score?: number | null
          created_at?: string
          id?: string
          insights?: Json
          project_id?: string | null
          recommendations?: Json | null
          user_id: string
        }
        Update: {
          analysis_type?: string
          confidence_score?: number | null
          created_at?: string
          id?: string
          insights?: Json
          project_id?: string | null
          recommendations?: Json | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "project_analytics_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
        ]
      }
      projects: {
        Row: {
          ai_recommendations: Json | null
          budget: Json | null
          created_at: string
          description: string | null
          due_date: string | null
          id: string
          linked_agreements: Json | null
          linked_structures: Json | null
          metadata: Json | null
          progress: number | null
          project_type: string | null
          start_date: string | null
          status: string
          tags: Json | null
          team: Json | null
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          ai_recommendations?: Json | null
          budget?: Json | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          linked_agreements?: Json | null
          linked_structures?: Json | null
          metadata?: Json | null
          progress?: number | null
          project_type?: string | null
          start_date?: string | null
          status?: string
          tags?: Json | null
          team?: Json | null
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          ai_recommendations?: Json | null
          budget?: Json | null
          created_at?: string
          description?: string | null
          due_date?: string | null
          id?: string
          linked_agreements?: Json | null
          linked_structures?: Json | null
          metadata?: Json | null
          progress?: number | null
          project_type?: string | null
          start_date?: string | null
          status?: string
          tags?: Json | null
          team?: Json | null
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      royalty_structure_versions: {
        Row: {
          change_summary: string | null
          changed_by: string
          created_at: string
          id: string
          structure_id: string
          version: number
          version_data: Json
        }
        Insert: {
          change_summary?: string | null
          changed_by: string
          created_at?: string
          id?: string
          structure_id: string
          version: number
          version_data: Json
        }
        Update: {
          change_summary?: string | null
          changed_by?: string
          created_at?: string
          id?: string
          structure_id?: string
          version?: number
          version_data?: Json
        }
        Relationships: [
          {
            foreignKeyName: "royalty_structure_versions_structure_id_fkey"
            columns: ["structure_id"]
            isOneToOne: false
            referencedRelation: "royalty_structures"
            referencedColumns: ["id"]
          },
        ]
      }
      royalty_structures: {
        Row: {
          base_rate: number
          conditions: Json | null
          created_at: string
          description: string | null
          id: string
          is_template: boolean | null
          metadata: Json | null
          minimum_guarantee: number | null
          name: string
          payment_frequency: string | null
          status: string | null
          structure_type: string
          territories: Json | null
          tiers: Json | null
          updated_at: string
          user_id: string
        }
        Insert: {
          base_rate?: number
          conditions?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          is_template?: boolean | null
          metadata?: Json | null
          minimum_guarantee?: number | null
          name: string
          payment_frequency?: string | null
          status?: string | null
          structure_type?: string
          territories?: Json | null
          tiers?: Json | null
          updated_at?: string
          user_id: string
        }
        Update: {
          base_rate?: number
          conditions?: Json | null
          created_at?: string
          description?: string | null
          id?: string
          is_template?: boolean | null
          metadata?: Json | null
          minimum_guarantee?: number | null
          name?: string
          payment_frequency?: string | null
          status?: string | null
          structure_type?: string
          territories?: Json | null
          tiers?: Json | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      signature_reminders: {
        Row: {
          created_at: string
          draft_id: string
          id: string
          is_active: boolean
          last_reminder_sent_at: string | null
          max_reminders: number | null
          next_reminder_at: string | null
          participant_id: string
          reminder_interval_hours: number
          reminders_sent: number | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          draft_id: string
          id?: string
          is_active?: boolean
          last_reminder_sent_at?: string | null
          max_reminders?: number | null
          next_reminder_at?: string | null
          participant_id: string
          reminder_interval_hours?: number
          reminders_sent?: number | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          draft_id?: string
          id?: string
          is_active?: boolean
          last_reminder_sent_at?: string | null
          max_reminders?: number | null
          next_reminder_at?: string | null
          participant_id?: string
          reminder_interval_hours?: number
          reminders_sent?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "signature_reminders_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "sla_drafts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "signature_reminders_participant_id_fkey"
            columns: ["participant_id"]
            isOneToOne: false
            referencedRelation: "sla_draft_participants"
            referencedColumns: ["id"]
          },
        ]
      }
      sla_agreements: {
        Row: {
          agreement_data: Json
          agreement_hash: string | null
          created_at: string | null
          id: string
          last_checked_at: string | null
          status: string | null
          structure_id: string | null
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
          structure_id?: string | null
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
          structure_id?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "fk_sla_agreements_structure"
            columns: ["structure_id"]
            isOneToOne: false
            referencedRelation: "royalty_structures"
            referencedColumns: ["id"]
          },
        ]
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
      sla_draft_comments: {
        Row: {
          content: string
          created_at: string | null
          draft_id: string
          field_path: string | null
          id: string
          resolved: boolean | null
          resolved_at: string | null
          resolved_by: string | null
          step_number: number
          user_id: string
        }
        Insert: {
          content: string
          created_at?: string | null
          draft_id: string
          field_path?: string | null
          id?: string
          resolved?: boolean | null
          resolved_at?: string | null
          resolved_by?: string | null
          step_number: number
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          draft_id?: string
          field_path?: string | null
          id?: string
          resolved?: boolean | null
          resolved_at?: string | null
          resolved_by?: string | null
          step_number?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sla_draft_comments_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "sla_drafts"
            referencedColumns: ["id"]
          },
        ]
      }
      sla_draft_participants: {
        Row: {
          accepted_at: string | null
          draft_id: string
          email: string
          id: string
          invitation_status: string | null
          invitation_token: string | null
          invited_at: string | null
          invited_by: string
          party_id: string | null
          permissions: Json | null
          role: string
          user_id: string | null
        }
        Insert: {
          accepted_at?: string | null
          draft_id: string
          email: string
          id?: string
          invitation_status?: string | null
          invitation_token?: string | null
          invited_at?: string | null
          invited_by: string
          party_id?: string | null
          permissions?: Json | null
          role?: string
          user_id?: string | null
        }
        Update: {
          accepted_at?: string | null
          draft_id?: string
          email?: string
          id?: string
          invitation_status?: string | null
          invitation_token?: string | null
          invited_at?: string | null
          invited_by?: string
          party_id?: string | null
          permissions?: Json | null
          role?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sla_draft_participants_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "sla_drafts"
            referencedColumns: ["id"]
          },
        ]
      }
      sla_draft_versions: {
        Row: {
          change_summary: string | null
          changed_by: string
          created_at: string | null
          draft_data: Json
          draft_id: string
          id: string
          version: number
        }
        Insert: {
          change_summary?: string | null
          changed_by: string
          created_at?: string | null
          draft_data: Json
          draft_id: string
          id?: string
          version: number
        }
        Update: {
          change_summary?: string | null
          changed_by?: string
          created_at?: string | null
          draft_data?: Json
          draft_id?: string
          id?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "sla_draft_versions_draft_id_fkey"
            columns: ["draft_id"]
            isOneToOne: false
            referencedRelation: "sla_drafts"
            referencedColumns: ["id"]
          },
        ]
      }
      sla_drafts: {
        Row: {
          approval_required: boolean | null
          approved_at: string | null
          created_at: string | null
          draft_data: Json
          finalized_at: string | null
          id: string
          is_template: boolean | null
          signatures_required: boolean | null
          status: string | null
          title: string
          updated_at: string | null
          user_id: string
          version: number | null
        }
        Insert: {
          approval_required?: boolean | null
          approved_at?: string | null
          created_at?: string | null
          draft_data?: Json
          finalized_at?: string | null
          id?: string
          is_template?: boolean | null
          signatures_required?: boolean | null
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id: string
          version?: number | null
        }
        Update: {
          approval_required?: boolean | null
          approved_at?: string | null
          created_at?: string | null
          draft_data?: Json
          finalized_at?: string | null
          id?: string
          is_template?: boolean | null
          signatures_required?: boolean | null
          status?: string | null
          title?: string
          updated_at?: string | null
          user_id?: string
          version?: number | null
        }
        Relationships: []
      }
      sla_reports: {
        Row: {
          agreement_id: string | null
          created_at: string | null
          date_range_end: string
          date_range_start: string
          id: string
          pdf_url: string | null
          report_data: Json
          report_type: string
          user_id: string
        }
        Insert: {
          agreement_id?: string | null
          created_at?: string | null
          date_range_end: string
          date_range_start: string
          id?: string
          pdf_url?: string | null
          report_data?: Json
          report_type: string
          user_id: string
        }
        Update: {
          agreement_id?: string | null
          created_at?: string | null
          date_range_end?: string
          date_range_start?: string
          id?: string
          pdf_url?: string | null
          report_data?: Json
          report_type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "sla_reports_agreement_id_fkey"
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
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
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
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user"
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
