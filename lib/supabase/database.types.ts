// Generated from the Academy Supabase project (nuscrpssiflnntmfqygr): the IBT
// training backend plus app_users. Regenerate after any migration.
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
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      app_secrets: {
        Row: {
          key: string
          value: string
        }
        Insert: {
          key: string
          value: string
        }
        Update: {
          key?: string
          value?: string
        }
        Relationships: []
      }
      app_users: {
        Row: {
          client_id: string | null
          created_at: string
          full_name: string | null
          id: string
          practitioner_id: string | null
          role: Database["public"]["Enums"]["app_role"]
          suspended: boolean
        }
        Insert: {
          client_id?: string | null
          created_at?: string
          full_name?: string | null
          id: string
          practitioner_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          suspended?: boolean
        }
        Update: {
          client_id?: string | null
          created_at?: string
          full_name?: string | null
          id?: string
          practitioner_id?: string | null
          role?: Database["public"]["Enums"]["app_role"]
          suspended?: boolean
        }
        Relationships: []
      }
      ibt_attempt_answers: {
        Row: {
          answered_at: string
          attempt_id: string
          chosen_index: number
          is_correct: boolean
          question_id: string
        }
        Insert: {
          answered_at?: string
          attempt_id: string
          chosen_index: number
          is_correct: boolean
          question_id: string
        }
        Update: {
          answered_at?: string
          attempt_id?: string
          chosen_index?: number
          is_correct?: boolean
          question_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "ibt_attempt_answers_attempt_id_fkey"
            columns: ["attempt_id"]
            isOneToOne: false
            referencedRelation: "ibt_attempts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_attempt_answers_question_id_fkey"
            columns: ["question_id"]
            isOneToOne: false
            referencedRelation: "ibt_questions"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_attempts: {
        Row: {
          attempt_number: number
          correct_count: number | null
          enrolment_id: string
          id: string
          kind: string
          module_id: string | null
          pass_mark: number
          passed: boolean | null
          question_ids: string[]
          score: number | null
          started_at: string
          submitted_at: string | null
          total_count: number | null
          variant: string
        }
        Insert: {
          attempt_number?: number
          correct_count?: number | null
          enrolment_id: string
          id?: string
          kind: string
          module_id?: string | null
          pass_mark: number
          passed?: boolean | null
          question_ids: string[]
          score?: number | null
          started_at?: string
          submitted_at?: string | null
          total_count?: number | null
          variant?: string
        }
        Update: {
          attempt_number?: number
          correct_count?: number | null
          enrolment_id?: string
          id?: string
          kind?: string
          module_id?: string | null
          pass_mark?: number
          passed?: boolean | null
          question_ids?: string[]
          score?: number | null
          started_at?: string
          submitted_at?: string | null
          total_count?: number | null
          variant?: string
        }
        Relationships: [
          {
            foreignKeyName: "ibt_attempts_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolment_progress"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_attempts_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_attempts_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_royalty_ledger"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_attempts_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "ibt_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_cohort_config: {
        Row: {
          certificate_hours: number
          cohort: string
          director_name: string | null
          director_signature_path: string | null
          final_pass_mark: number
          final_question_count: number
          partner_credential: string | null
          partner_ibao_number: string | null
          partner_name: string | null
          partner_signature_path: string | null
          quiz_pass_mark: number
          updated_at: string
        }
        Insert: {
          certificate_hours?: number
          cohort: string
          director_name?: string | null
          director_signature_path?: string | null
          final_pass_mark?: number
          final_question_count?: number
          partner_credential?: string | null
          partner_ibao_number?: string | null
          partner_name?: string | null
          partner_signature_path?: string | null
          quiz_pass_mark?: number
          updated_at?: string
        }
        Update: {
          certificate_hours?: number
          cohort?: string
          director_name?: string | null
          director_signature_path?: string | null
          final_pass_mark?: number
          final_question_count?: number
          partner_credential?: string | null
          partner_ibao_number?: string | null
          partner_name?: string | null
          partner_signature_path?: string | null
          quiz_pass_mark?: number
          updated_at?: string
        }
        Relationships: []
      }
      ibt_enrolments: {
        Row: {
          access_expires_at: string | null
          app_user_id: string
          certificate_issued_at: string | null
          certificate_revoked_at: string | null
          certificate_serial: string | null
          certificate_video_percent: number | null
          cohort: string
          created_at: string
          enrolled_at: string
          fee_refunded_at: string | null
          final_assessment_passed_at: string | null
          final_assessment_score: number | null
          granted_by: string | null
          id: string
          net_fee_aed: number | null
          notes: string | null
          registration_id: string | null
          status: string
        }
        Insert: {
          access_expires_at?: string | null
          app_user_id: string
          certificate_issued_at?: string | null
          certificate_revoked_at?: string | null
          certificate_serial?: string | null
          certificate_video_percent?: number | null
          cohort?: string
          created_at?: string
          enrolled_at?: string
          fee_refunded_at?: string | null
          final_assessment_passed_at?: string | null
          final_assessment_score?: number | null
          granted_by?: string | null
          id?: string
          net_fee_aed?: number | null
          notes?: string | null
          registration_id?: string | null
          status?: string
        }
        Update: {
          access_expires_at?: string | null
          app_user_id?: string
          certificate_issued_at?: string | null
          certificate_revoked_at?: string | null
          certificate_serial?: string | null
          certificate_video_percent?: number | null
          cohort?: string
          created_at?: string
          enrolled_at?: string
          fee_refunded_at?: string | null
          final_assessment_passed_at?: string | null
          final_assessment_score?: number | null
          granted_by?: string | null
          id?: string
          net_fee_aed?: number | null
          notes?: string | null
          registration_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "ibt_enrolments_app_user_id_fkey"
            columns: ["app_user_id"]
            isOneToOne: false
            referencedRelation: "app_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_enrolments_granted_by_fkey"
            columns: ["granted_by"]
            isOneToOne: false
            referencedRelation: "app_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_enrolments_registration_id_fkey"
            columns: ["registration_id"]
            isOneToOne: false
            referencedRelation: "ibt_registrations"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_lesson_progress: {
        Row: {
          completed_at: string | null
          enrolment_id: string
          first_started_at: string
          furthest_second: number
          id: string
          last_seen_at: string
          lesson_id: string
          percent_watched: number
          total_buckets: number
          watched_buckets: number[]
        }
        Insert: {
          completed_at?: string | null
          enrolment_id: string
          first_started_at?: string
          furthest_second?: number
          id?: string
          last_seen_at?: string
          lesson_id: string
          percent_watched?: number
          total_buckets: number
          watched_buckets?: number[]
        }
        Update: {
          completed_at?: string | null
          enrolment_id?: string
          first_started_at?: string
          furthest_second?: number
          id?: string
          last_seen_at?: string
          lesson_id?: string
          percent_watched?: number
          total_buckets?: number
          watched_buckets?: number[]
        }
        Relationships: [
          {
            foreignKeyName: "ibt_lesson_progress_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolment_progress"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_lesson_progress_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_lesson_progress_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_royalty_ledger"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "ibt_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_lesson_queries: {
        Row: {
          answer: string | null
          answered_at: string | null
          answered_by: string | null
          body: string
          created_at: string
          enrolment_id: string
          id: string
          is_pinned: boolean
          lesson_id: string | null
        }
        Insert: {
          answer?: string | null
          answered_at?: string | null
          answered_by?: string | null
          body: string
          created_at?: string
          enrolment_id: string
          id?: string
          is_pinned?: boolean
          lesson_id?: string | null
        }
        Update: {
          answer?: string | null
          answered_at?: string | null
          answered_by?: string | null
          body?: string
          created_at?: string
          enrolment_id?: string
          id?: string
          is_pinned?: boolean
          lesson_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ibt_lesson_queries_answered_by_fkey"
            columns: ["answered_by"]
            isOneToOne: false
            referencedRelation: "app_users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_lesson_queries_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolment_progress"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_lesson_queries_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_lesson_queries_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_royalty_ledger"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_lesson_queries_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "ibt_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_lessons: {
        Row: {
          captions_ref: string | null
          created_at: string
          duration_seconds: number
          id: string
          is_published: boolean
          is_required: boolean
          module_id: string
          objective: string | null
          position: number
          resources: Json
          slug: string
          title: string
          video_provider: string
          video_ref: string | null
        }
        Insert: {
          captions_ref?: string | null
          created_at?: string
          duration_seconds: number
          id?: string
          is_published?: boolean
          is_required?: boolean
          module_id: string
          objective?: string | null
          position?: number
          resources?: Json
          slug: string
          title: string
          video_provider?: string
          video_ref?: string | null
        }
        Update: {
          captions_ref?: string | null
          created_at?: string
          duration_seconds?: number
          id?: string
          is_published?: boolean
          is_required?: boolean
          module_id?: string
          objective?: string | null
          position?: number
          resources?: Json
          slug?: string
          title?: string
          video_provider?: string
          video_ref?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ibt_lessons_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "ibt_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_modules: {
        Row: {
          cohort: string
          created_at: string
          id: string
          is_published: boolean
          position: number
          slug: string
          summary: string | null
          title: string
          topic_area: string | null
        }
        Insert: {
          cohort?: string
          created_at?: string
          id?: string
          is_published?: boolean
          position?: number
          slug: string
          summary?: string | null
          title: string
          topic_area?: string | null
        }
        Update: {
          cohort?: string
          created_at?: string
          id?: string
          is_published?: boolean
          position?: number
          slug?: string
          summary?: string | null
          title?: string
          topic_area?: string | null
        }
        Relationships: []
      }
      ibt_partner_users: {
        Row: {
          app_user_id: string
          cohort: string | null
          created_at: string
          display_name: string | null
        }
        Insert: {
          app_user_id: string
          cohort?: string | null
          created_at?: string
          display_name?: string | null
        }
        Update: {
          app_user_id?: string
          cohort?: string | null
          created_at?: string
          display_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ibt_partner_users_app_user_id_fkey"
            columns: ["app_user_id"]
            isOneToOne: true
            referencedRelation: "app_users"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_pending_partners: {
        Row: {
          cohort: string | null
          created_at: string
          display_name: string | null
          email: string
          invited_by: string | null
        }
        Insert: {
          cohort?: string | null
          created_at?: string
          display_name?: string | null
          email: string
          invited_by?: string | null
        }
        Update: {
          cohort?: string | null
          created_at?: string
          display_name?: string | null
          email?: string
          invited_by?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ibt_pending_partners_invited_by_fkey"
            columns: ["invited_by"]
            isOneToOne: false
            referencedRelation: "app_users"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_questions: {
        Row: {
          cohort: string
          correct_index: number
          created_at: string
          id: string
          is_published: boolean
          kind: string
          module_id: string | null
          options: Json
          position: number
          prompt: string
          rationale: string | null
          topic_area: string | null
          variant: string
        }
        Insert: {
          cohort?: string
          correct_index: number
          created_at?: string
          id?: string
          is_published?: boolean
          kind?: string
          module_id?: string | null
          options: Json
          position?: number
          prompt: string
          rationale?: string | null
          topic_area?: string | null
          variant?: string
        }
        Update: {
          cohort?: string
          correct_index?: number
          created_at?: string
          id?: string
          is_published?: boolean
          kind?: string
          module_id?: string | null
          options?: Json
          position?: number
          prompt?: string
          rationale?: string | null
          topic_area?: string | null
          variant?: string
        }
        Relationships: [
          {
            foreignKeyName: "ibt_questions_module_id_fkey"
            columns: ["module_id"]
            isOneToOne: false
            referencedRelation: "ibt_modules"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_registrations: {
        Row: {
          amount_paid: number
          balance_due_aed: number | null
          cohort: string
          created_at: string
          email: string | null
          emirate: string | null
          id: string
          is_deposit: boolean
          name: string
          phone: string | null
          status: string
          ziina_payment_intent_id: string | null
          ziina_status: string | null
          payment_provider: string
          stripe_payment_intent_id: string | null
          stripe_session_id: string | null
        }
        Insert: {
          amount_paid?: number
          balance_due_aed?: number | null
          cohort?: string
          created_at?: string
          email?: string | null
          emirate?: string | null
          id?: string
          is_deposit?: boolean
          name: string
          phone?: string | null
          status?: string
          ziina_payment_intent_id?: string | null
          ziina_status?: string | null
          payment_provider?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
        }
        Update: {
          amount_paid?: number
          balance_due_aed?: number | null
          cohort?: string
          created_at?: string
          email?: string | null
          emirate?: string | null
          id?: string
          is_deposit?: boolean
          name?: string
          phone?: string | null
          status?: string
          ziina_payment_intent_id?: string | null
          ziina_status?: string | null
          payment_provider?: string
          stripe_payment_intent_id?: string | null
          stripe_session_id?: string | null
        }
        Relationships: []
      }
      ibt_view_events: {
        Row: {
          created_at: string
          detail: string | null
          enrolment_id: string
          id: number
          kind: string
          lesson_id: string
          new_buckets: number
          position_second: number | null
        }
        Insert: {
          created_at?: string
          detail?: string | null
          enrolment_id: string
          id?: number
          kind: string
          lesson_id: string
          new_buckets?: number
          position_second?: number | null
        }
        Update: {
          created_at?: string
          detail?: string | null
          enrolment_id?: string
          id?: number
          kind?: string
          lesson_id?: string
          new_buckets?: number
          position_second?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ibt_view_events_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolment_progress"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_view_events_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_enrolments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ibt_view_events_enrolment_id_fkey"
            columns: ["enrolment_id"]
            isOneToOne: false
            referencedRelation: "ibt_royalty_ledger"
            referencedColumns: ["enrolment_id"]
          },
          {
            foreignKeyName: "ibt_view_events_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "ibt_lessons"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      ibt_enrolment_progress: {
        Row: {
          app_user_id: string | null
          cohort: string | null
          enrolment_id: string | null
          last_activity_at: string | null
          required_buckets: number | null
          required_lessons: number | null
          required_lessons_completed: number | null
          required_percent_watched: number | null
          status: string | null
          watched_required_buckets: number | null
        }
        Relationships: [
          {
            foreignKeyName: "ibt_enrolments_app_user_id_fkey"
            columns: ["app_user_id"]
            isOneToOne: false
            referencedRelation: "app_users"
            referencedColumns: ["id"]
          },
        ]
      }
      ibt_question_coverage: {
        Row: {
          cohort: string | null
          kind: string | null
          published: number | null
          topic_area: string | null
          total: number | null
          variant: string | null
        }
        Relationships: []
      }
      ibt_royalty_ledger: {
        Row: {
          assessment_ok: boolean | null
          certificate_issued_at: string | null
          certificate_ok: boolean | null
          certificate_revoked_at: string | null
          certificate_serial: string | null
          certificate_video_percent: number | null
          clearance_ok: boolean | null
          cohort: string | null
          enrolment_id: string | null
          fee_ok: boolean | null
          fee_refunded_at: string | null
          full_name: string | null
          is_qualifying: boolean | null
          net_fee_aed: number | null
          qualifies_on: string | null
          required_percent_watched: number | null
          royalty_aed: number | null
          video_ok: boolean | null
        }
        Relationships: []
      }
    }
    Functions: {
      attach_ibt_registration_stripe: {
        Args: { p_registration_id: string; p_session_id: string }
        Returns: undefined
      }
      attach_ibt_registration_intent: {
        Args: {
          p_payment_intent_id: string
          p_registration_id: string
          p_status: string
        }
        Returns: undefined
      }
      complete_ibt_registration_stripe: {
        Args: { p_payment_intent_id: string; p_secret: string; p_session_id: string }
        Returns: undefined
      }
      complete_ibt_registration_payment: {
        Args: {
          p_payment_intent_id: string
          p_secret: string
          p_status: string
        }
        Returns: undefined
      }
      get_ibt_payment_intent_id: {
        Args: { p_registration_id: string }
        Returns: string
      }
      ibt_admin_enrolments: {
        Args: { p_cohort?: string }
        Returns: {
          app_user_id: string
          certificate_issued_at: string
          certificate_revoked_at: string
          certificate_serial: string
          cohort: string
          email: string
          enrolled_at: string
          enrolment_id: string
          fee_refunded_at: string
          final_assessment_passed_at: string
          final_assessment_score: number
          full_name: string
          is_qualifying: boolean
          last_activity_at: string
          net_fee_aed: number
          qualifies_on: string
          registration_id: string
          registration_status: string
          required_lessons: number
          required_lessons_completed: number
          required_percent_watched: number
          status: string
        }[]
      }
      ibt_answer_query: {
        Args: { p_answer: string; p_id: string; p_pin?: boolean }
        Returns: Json
      }
      ibt_attempt_questions: {
        Args: { p_attempt_id: string }
        Returns: {
          options: Json
          ordinal: number
          prompt: string
          question_id: string
          topic_area: string
        }[]
      }
      ibt_attempt_review: {
        Args: { p_attempt_id: string }
        Returns: {
          chosen_index: number
          correct_index: number
          is_correct: boolean
          options: Json
          ordinal: number
          prompt: string
          question_id: string
          rationale: string
          topic_area: string
        }[]
      }
      ibt_bucket_seconds: { Args: never; Returns: number }
      ibt_can_view_module: { Args: { p_module_id: string }; Returns: boolean }
      ibt_enrolment_for: { Args: { p_cohort: string }; Returns: string }
      ibt_grant_enrolment: {
        Args: {
          p_cohort?: string
          p_email: string
          p_net_fee?: number
          p_registration_id?: string
        }
        Returns: Json
      }
      ibt_grant_partner: {
        Args: { p_cohort?: string; p_display_name?: string; p_email: string }
        Returns: Json
      }
      ibt_has_any_access: { Args: never; Returns: boolean }
      ibt_instructor_overview: { Args: { p_cohort?: string }; Returns: Json }
      ibt_instructor_students: {
        Args: { p_cohort?: string }
        Returns: {
          assessment_passed: boolean
          assessment_score: number
          attempts_taken: number
          certified: boolean
          cohort: string
          days_quiet: number
          enrolled_at: string
          last_activity_at: string
          lessons_completed: number
          lessons_total: number
          percent_watched: number
          student_name: string
        }[]
      }
      ibt_invite_partner: {
        Args: { p_cohort?: string; p_display_name?: string; p_email: string }
        Returns: Json
      }
      ibt_is_partner: { Args: never; Returns: boolean }
      ibt_item_analysis: {
        Args: { p_cohort?: string }
        Returns: {
          is_published: boolean
          kind: string
          percent_correct: number
          prompt: string
          question_id: string
          times_answered: number
          times_correct: number
          topic_area: string
          variant: string
        }[]
      }
      ibt_lesson_engagement: {
        Args: { p_cohort?: string }
        Returns: {
          avg_coverage: number
          duration_seconds: number
          is_required: boolean
          lesson_id: string
          lesson_title: string
          module_title: string
          ordinal: number
          students_completed: number
          students_started: number
        }[]
      }
      ibt_lesson_is_visible: { Args: { p_lesson_id: string }; Returns: boolean }
      ibt_lesson_unlocked: {
        Args: { p_enrolment_id: string; p_lesson_id: string }
        Returns: boolean
      }
      ibt_module_quiz_status: {
        Args: { p_enrolment_id: string }
        Returns: {
          best_score: number | null
          has_quiz: boolean
          module_id: string
          passed: boolean
        }[]
      }
      ibt_owns_enrolment: { Args: { p_enrolment_id: string }; Returns: boolean }
      ibt_partner_list: {
        Args: never
        Returns: {
          app_user_id: string
          cohort: string
          created_at: string
          display_name: string
          email: string
          full_name: string
        }[]
      }
      ibt_partner_statement: {
        Args: { p_cohort?: string }
        Returns: {
          assessment_score: number
          certificate_issued_at: string
          certificate_serial: string
          enrolment_id: string
          is_qualifying: boolean
          month: string
          percent_watched: number
          qualifies_on: string
          royalty_aed: number
          student_name: string
        }[]
      }
      ibt_purge_demo_accounts: { Args: never; Returns: Json }
      ibt_query_queue: {
        Args: { p_only_open?: boolean }
        Returns: {
          answer: string
          answered_at: string
          body: string
          created_at: string
          enrolment_id: string
          id: string
          is_pinned: boolean
          lesson_title: string
          module_title: string
          student_name: string
        }[]
      }
      ibt_record_progress: {
        Args: { p_buckets: number[]; p_lesson_id: string; p_position: number }
        Returns: Json
      }
      ibt_start_attempt: {
        Args: { p_kind: string; p_module_id?: string }
        Returns: Json
      }
      ibt_submit_attempt: {
        Args: { p_answers: Json; p_attempt_id: string }
        Returns: Json
      }
      ibt_topic_performance: {
        Args: { p_cohort?: string }
        Returns: {
          percent_correct: number
          questions: number
          times_answered: number
          topic_area: string
        }[]
      }
      ibt_verify_certificate: { Args: { p_serial: string }; Returns: Json }
      is_staff: { Args: never; Returns: boolean }
    }
    Enums: {
      app_role:
        | "master_admin"
        | "clinical_lead"
        | "staff"
        | "practitioner"
        | "family_school"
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
    Enums: {
      app_role: [
        "master_admin",
        "clinical_lead",
        "staff",
        "practitioner",
        "family_school",
      ],
    },
  },
} as const
