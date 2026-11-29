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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      customer_notifications: {
        Row: {
          created_at: string
          id: string
          message: string
          order_id: string | null
          read_at: string | null
          title: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: string
          message: string
          order_id?: string | null
          read_at?: string | null
          title: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          message?: string
          order_id?: string | null
          read_at?: string | null
          title?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "customer_notifications_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      dishes: {
        Row: {
          category: string
          created_at: string
          featured: boolean
          formats: Json
          group_price: number | null
          id: string
          image_url: string | null
          in_carousel: boolean
          ingredients: string | null
          is_available: boolean
          name: string
          price: number
          published: boolean
        }
        Insert: {
          category?: string
          created_at?: string
          featured?: boolean
          formats?: Json
          group_price?: number | null
          id?: string
          image_url?: string | null
          in_carousel?: boolean
          ingredients?: string | null
          is_available?: boolean
          name: string
          price: number
          published?: boolean
        }
        Update: {
          category?: string
          created_at?: string
          featured?: boolean
          formats?: Json
          group_price?: number | null
          id?: string
          image_url?: string | null
          in_carousel?: boolean
          ingredients?: string | null
          is_available?: boolean
          name?: string
          price?: number
          published?: boolean
        }
        Relationships: []
      }
      extras: {
        Row: {
          categories: string[]
          created_at: string
          dish_ids: string[]
          id: string
          is_available: boolean
          name: string
          price: number
        }
        Insert: {
          categories?: string[]
          created_at?: string
          dish_ids?: string[]
          id?: string
          is_available?: boolean
          name: string
          price?: number
        }
        Update: {
          categories?: string[]
          created_at?: string
          dish_ids?: string[]
          id?: string
          is_available?: boolean
          name?: string
          price?: number
        }
        Relationships: []
      }
      group_settings: {
        Row: {
          discount_type: string
          discount_value: number
          enabled: boolean
          id: number
          lead_hours: number
          min_items: number
          updated_at: string
        }
        Insert: {
          discount_type?: string
          discount_value?: number
          enabled?: boolean
          id?: number
          lead_hours?: number
          min_items?: number
          updated_at?: string
        }
        Update: {
          discount_type?: string
          discount_value?: number
          enabled?: boolean
          id?: number
          lead_hours?: number
          min_items?: number
          updated_at?: string
        }
        Relationships: []
      }
      orders: {
        Row: {
          cancel_notified: boolean
          cancel_reason: string | null
          cancelled_by: string | null
          created_at: string
          customer_email: string | null
          customer_name: string
          customer_phone: string | null
          delivery_location: string
          delivery_time: string
          delivery_type: string | null
          discount_total: number
          id: string
          is_group: boolean
          items: Json
          note: string | null
          order_number: string | null
          order_type: string
          original_total: number | null
          payment_method: string
          scheduled_at: string | null
          status: string
          telegram_notified: boolean
          total: number
          user_id: string | null
        }
        Insert: {
          cancel_notified?: boolean
          cancel_reason?: string | null
          cancelled_by?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name: string
          customer_phone?: string | null
          delivery_location: string
          delivery_time: string
          delivery_type?: string | null
          discount_total?: number
          id?: string
          is_group?: boolean
          items: Json
          note?: string | null
          order_number?: string | null
          order_type?: string
          original_total?: number | null
          payment_method: string
          scheduled_at?: string | null
          status?: string
          telegram_notified?: boolean
          total: number
          user_id?: string | null
        }
        Update: {
          cancel_notified?: boolean
          cancel_reason?: string | null
          cancelled_by?: string | null
          created_at?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string | null
          delivery_location?: string
          delivery_time?: string
          delivery_type?: string | null
          discount_total?: number
          id?: string
          is_group?: boolean
          items?: Json
          note?: string | null
          order_number?: string | null
          order_type?: string
          original_total?: number | null
          payment_method?: string
          scheduled_at?: string | null
          status?: string
          telegram_notified?: boolean
          total?: number
          user_id?: string | null
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          id: string
          name: string
          usual_location: string
        }
        Insert: {
          created_at?: string
          id: string
          name?: string
          usual_location?: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          usual_location?: string
        }
        Relationships: []
      }
      shop_settings: {
        Row: {
          close_time: string
          eta_minutes: number
          id: number
          immediate_open: boolean
          individual_locked: boolean
          lead_minutes: number
          open_time: string
          updated_at: string
        }
        Insert: {
          close_time?: string
          eta_minutes?: number
          id?: number
          immediate_open?: boolean
          individual_locked?: boolean
          lead_minutes?: number
          open_time?: string
          updated_at?: string
        }
        Update: {
          close_time?: string
          eta_minutes?: number
          id?: number
          immediate_open?: boolean
          individual_locked?: boolean
          lead_minutes?: number
          open_time?: string
          updated_at?: string
        }
        Relationships: []
      }
      telegram_settings: {
        Row: {
          chat_id: number
          id: number
          updated_at: string
        }
        Insert: {
          chat_id: number
          id?: number
          updated_at?: string
        }
        Update: {
          chat_id?: number
          id?: number
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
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
      admin_add: { Args: { _email: string }; Returns: undefined }
      admin_broadcast: {
        Args: { _message: string; _title: string }
        Returns: number
      }
      admin_customers: {
        Args: never
        Returns: {
          created_at: string
          email: string
          id: string
          name: string
          order_count: number
          usual_location: string
        }[]
      }
      admin_list: {
        Args: never
        Returns: {
          email: string
          user_id: string
        }[]
      }
      admin_remove: { Args: { _user_id: string }; Returns: undefined }
      cancel_order_client: {
        Args: { _number: string; _reason: string }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      order_number_of: { Args: { _id: string }; Returns: string }
      place_order: {
        Args: {
          _customer_name: string
          _delivery_location: string
          _delivery_time: string
          _items: Json
          _note: string
          _payment_method: string
        }
        Returns: string
      }
      place_order_v2: {
        Args: {
          _customer_email: string
          _customer_name: string
          _customer_phone: string
          _delivery_location: string
          _delivery_time: string
          _items: Json
          _note: string
          _payment_method: string
        }
        Returns: string
      }
      place_order_v3: {
        Args: {
          _customer_email: string
          _customer_name: string
          _customer_phone: string
          _delivery_location: string
          _delivery_time: string
          _delivery_type: string
          _items: Json
          _note: string
          _payment_method: string
        }
        Returns: string
      }
      place_order_v4: {
        Args: {
          _customer_email: string
          _customer_name: string
          _customer_phone: string
          _delivery_location: string
          _delivery_type: string
          _items: Json
          _note: string
          _order_type: string
          _payment_method: string
          _scheduled_at: string
        }
        Returns: string
      }
      place_order_v5: {
        Args: {
          _customer_email: string
          _customer_name: string
          _customer_phone: string
          _delivery_location: string
          _delivery_type: string
          _items: Json
          _note: string
          _order_type: string
          _payment_method: string
          _scheduled_at: string
        }
        Returns: string
      }
      track_order: {
        Args: { _number: string }
        Returns: {
          cancel_reason: string
          cancelled_by: string
          created_at: string
          delivery_location: string
          items: Json
          order_number: string
          order_type: string
          payment_method: string
          scheduled_at: string
          status: string
          total: number
        }[]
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
