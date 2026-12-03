// The one table the Academy still writes in the Special Minds UAE database
// (project specialmindscrm, exfzewsdznyubhrvfald): leads, by anonymous INSERT
// only, so register-interest enquiries keep landing on the staff Leads page on
// specialminds.ae. Copied from that project's generated types.
export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type UaeDatabase = {
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      leads: {
        Row: {
          child_age: string | null
          condition: string | null
          conditions_supported: string | null
          created_at: string
          curricula_taught: string | null
          email: string | null
          emirate: string | null
          experience_years: string | null
          gender: string | null
          handled: boolean
          id: string
          kind: string
          languages_spoken: string | null
          message: string | null
          name: string
          page: string | null
          phone: string | null
          photo_path: string | null
          qualifications: string | null
          reference1_contact: string | null
          reference1_name: string | null
          reference1_relationship: string | null
          reference2_contact: string | null
          reference2_name: string | null
          reference2_relationship: string | null
          referred_by_code: string | null
          service_interest: string | null
          setting_preference: string | null
          specialisation: string | null
          type: string | null
          urgency: string | null
        }
        Insert: {
          child_age?: string | null
          condition?: string | null
          conditions_supported?: string | null
          created_at?: string
          curricula_taught?: string | null
          email?: string | null
          emirate?: string | null
          experience_years?: string | null
          gender?: string | null
          handled?: boolean
          id?: string
          kind: string
          languages_spoken?: string | null
          message?: string | null
          name: string
          page?: string | null
          phone?: string | null
          photo_path?: string | null
          qualifications?: string | null
          reference1_contact?: string | null
          reference1_name?: string | null
          reference1_relationship?: string | null
          reference2_contact?: string | null
          reference2_name?: string | null
          reference2_relationship?: string | null
          referred_by_code?: string | null
          service_interest?: string | null
          setting_preference?: string | null
          specialisation?: string | null
          type?: string | null
          urgency?: string | null
        }
        Update: {
          child_age?: string | null
          condition?: string | null
          conditions_supported?: string | null
          created_at?: string
          curricula_taught?: string | null
          email?: string | null
          emirate?: string | null
          experience_years?: string | null
          gender?: string | null
          handled?: boolean
          id?: string
          kind?: string
          languages_spoken?: string | null
          message?: string | null
          name?: string
          page?: string | null
          phone?: string | null
          photo_path?: string | null
          qualifications?: string | null
          reference1_contact?: string | null
          reference1_name?: string | null
          reference1_relationship?: string | null
          reference2_contact?: string | null
          reference2_name?: string | null
          reference2_relationship?: string | null
          referred_by_code?: string | null
          service_interest?: string | null
          setting_preference?: string | null
          specialisation?: string | null
          type?: string | null
          urgency?: string | null
        }
        Relationships: []
      }
    }
    Views: { [_ in never]: never }
    Functions: { [_ in never]: never }
    Enums: { [_ in never]: never }
    CompositeTypes: { [_ in never]: never }
  }
}
