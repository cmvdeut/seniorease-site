-- SeniorEase herroepingsformulier: duurzame limieten (Neon Postgres)
-- Niet uitvoeren op productie zonder expliciet akkoord.
-- Nodig vóór publicatie van de beschermde herroepings-API.

CREATE TABLE IF NOT EXISTS lesmateriaal_herroepen_limits (
  bucket_key TEXT PRIMARY KEY,
  hit_count INTEGER NOT NULL,
  reset_at TIMESTAMPTZ NOT NULL
);
