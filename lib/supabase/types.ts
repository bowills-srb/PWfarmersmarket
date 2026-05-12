export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          phone: string | null;
          created_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          phone?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          phone?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      membership_tiers: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          price_cents: number;
          items_per_week: number;
          stripe_price_id: string | null;
          active: boolean;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          price_cents: number;
          items_per_week: number;
          stripe_price_id?: string | null;
          active?: boolean;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          price_cents?: number;
          items_per_week?: number;
          stripe_price_id?: string | null;
          active?: boolean;
        };
        Relationships: [];
      };
      memberships: {
        Row: {
          id: string;
          user_id: string;
          tier_id: string;
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          status: string;
          current_period_end: string | null;
          pickup_day: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          tier_id: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          status?: string;
          current_period_end?: string | null;
          pickup_day?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          tier_id?: string;
          stripe_customer_id?: string | null;
          stripe_subscription_id?: string | null;
          status?: string;
          current_period_end?: string | null;
          pickup_day?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      pickup_weeks: {
        Row: {
          id: string;
          week_start_date: string;
          pickup_date: string;
          status: string;
          notes: string | null;
        };
        Insert: {
          id?: string;
          week_start_date: string;
          pickup_date: string;
          status?: string;
          notes?: string | null;
        };
        Update: {
          id?: string;
          week_start_date?: string;
          pickup_date?: string;
          status?: string;
          notes?: string | null;
        };
        Relationships: [];
      };
      box_contents: {
        Row: {
          id: string;
          pickup_week_id: string;
          membership_id: string;
          items: Json;
          picked_up: boolean;
        };
        Insert: {
          id?: string;
          pickup_week_id: string;
          membership_id: string;
          items?: Json;
          picked_up?: boolean;
        };
        Update: {
          id?: string;
          pickup_week_id?: string;
          membership_id?: string;
          items?: Json;
          picked_up?: boolean;
        };
        Relationships: [];
      };
      blog_posts: {
        Row: {
          id: string;
          slug: string;
          title: string;
          excerpt: string | null;
          content_md: string;
          cover_image_url: string | null;
          author_id: string | null;
          published: boolean;
          published_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title: string;
          excerpt?: string | null;
          content_md: string;
          cover_image_url?: string | null;
          author_id?: string | null;
          published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: string;
          excerpt?: string | null;
          content_md?: string;
          cover_image_url?: string | null;
          author_id?: string | null;
          published?: boolean;
          published_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      vendors: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          image_url: string | null;
          website_url: string | null;
          social_links: Json | null;
          active: boolean;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          image_url?: string | null;
          website_url?: string | null;
          social_links?: Json | null;
          active?: boolean;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          image_url?: string | null;
          website_url?: string | null;
          social_links?: Json | null;
          active?: boolean;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
