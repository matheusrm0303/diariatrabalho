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
      adiantamentos: {
        Row: {
          created_at: string
          data: string
          id: string
          observacao: string | null
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          data: string
          id?: string
          observacao?: string | null
          user_id: string
          valor?: number
        }
        Update: {
          created_at?: string
          data?: string
          id?: string
          observacao?: string | null
          user_id?: string
          valor?: number
        }
        Relationships: []
      }
      contatos_fechamento: {
        Row: {
          created_at: string
          id: string
          nome: string
          telefone: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          nome: string
          telefone: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          nome?: string
          telefone?: string
          user_id?: string
        }
        Relationships: []
      }
      diarias: {
        Row: {
          alimentacao: number | null
          alimentacao_obs: string | null
          alimentacao_tipo: string | null
          comprovante_path: string | null
          created_at: string
          data: string
          descricao: string
          endereco: string | null
          id: string
          latitude: number | null
          local: string
          longitude: number | null
          status: string
          tipo: string
          updated_at: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          alimentacao?: number | null
          alimentacao_obs?: string | null
          alimentacao_tipo?: string | null
          comprovante_path?: string | null
          created_at?: string
          data: string
          descricao?: string
          endereco?: string | null
          id?: string
          latitude?: number | null
          local?: string
          longitude?: number | null
          status?: string
          tipo: string
          updated_at?: string
          user_id: string
          valor?: number
        }
        Update: {
          alimentacao?: number | null
          alimentacao_obs?: string | null
          alimentacao_tipo?: string | null
          comprovante_path?: string | null
          created_at?: string
          data?: string
          descricao?: string
          endereco?: string | null
          id?: string
          latitude?: number | null
          local?: string
          longitude?: number | null
          status?: string
          tipo?: string
          updated_at?: string
          user_id?: string
          valor?: number
        }
        Relationships: []
      }
      gastos: {
        Row: {
          categoria: string
          comprovante_path: string | null
          created_at: string
          data: string
          descricao: string
          id: string
          status: string
          user_id: string
          valor: number
        }
        ComputedFields: never
        Insert: {
          categoria?: string
          comprovante_path?: string | null
          created_at?: string
          data: string
          descricao?: string
          id?: string
          status?: string
          user_id: string
          valor?: number
        }
        Update: {
          categoria?: string
          comprovante_path?: string | null
          created_at?: string
          data?: string
          descricao?: string
          id?: string
          status?: string
          user_id?: string
          valor?: number
        }
        Relationships: []
      }
      pix_chaves: {
        Row: {
          banco: string
          chave: string
          created_at: string
          id: string
          rotulo: string
          tipo: string
          titular: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          banco?: string
          chave: string
          created_at?: string
          id?: string
          rotulo?: string
          tipo?: string
          titular?: string
          user_id: string
        }
        Update: {
          banco?: string
          chave?: string
          created_at?: string
          id?: string
          rotulo?: string
          tipo?: string
          titular?: string
          user_id?: string
        }
        Relationships: []
      }
      user_diaria_defaults: {
        Row: {
          created_at: string
          empresa: string
          updated_at: string
          user_id: string
          valor_deposito: number
          valor_rua: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          empresa?: string
          updated_at?: string
          user_id: string
          valor_deposito?: number
          valor_rua?: number
        }
        Update: {
          created_at?: string
          empresa?: string
          updated_at?: string
          user_id?: string
          valor_deposito?: number
          valor_rua?: number
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      admin_list_users: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          email_confirmed: boolean
          empresa: string
          id: string
          is_admin: boolean
          last_sign_in_at: string
          qtd_diarias: number
          total_adiantamentos: number
          total_diarias: number
          valor_deposito: number
          valor_rua: number
        }[]
      }
      admin_set_defaults: {
        Args: { _user_id: string; _valor_deposito: number; _valor_rua: number }
        Returns: undefined
      }
      admin_set_empresa: {
        Args: { _empresa: string; _user_id: string }
        Returns: undefined
      }
      admin_toggle_admin: {
        Args: { _make_admin: boolean; _user_id: string }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      set_own_empresa: { Args: { _empresa: string }; Returns: undefined }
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
