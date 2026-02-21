import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://bxticryxfcspiccgejii.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ4dGljcnl4ZmNzcGljY2dlamlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzEzMzgzMTAsImV4cCI6MjA4NjkxNDMxMH0.n2LBw8m00ZeKiSQ--DQW3Yg-jw1Dst1u01eKzlSE7zE";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_ANON_KEY
);
