import type { FilmRow } from "@/lib/types";

export type Database = {
  public: {
    Tables: {
      films: {
        Row: FilmRow;
        Insert: Omit<FilmRow, "id" | "created_at" | "updated_at"> & {
          id?: string;
          created_at?: string;
          updated_at?: string;
          people_directors?: FilmRow["people_directors"];
          people_cast?: FilmRow["people_cast"];
        };
        Update: Partial<Database["public"]["Tables"]["films"]["Insert"]>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
