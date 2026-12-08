CREATE TABLE IF NOT EXISTS public.urls (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    short_code text NOT NULL UNIQUE,
    original_code text NOT NULL,
    created_at timestamptz DEFAULT now()
);