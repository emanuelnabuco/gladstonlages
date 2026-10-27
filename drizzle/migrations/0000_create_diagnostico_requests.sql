CREATE TABLE public.diagnostico_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  nome text NOT NULL,
  whatsapp text NOT NULL,
  email text NOT NULL,
  empresa text,
  cargo text,
  faturamento text,
  colaboradores text,
  desafio text,
  urgencia text
);
GRANT INSERT ON public.diagnostico_requests TO anon, authenticated;
GRANT ALL ON public.diagnostico_requests TO service_role;
ALTER TABLE public.diagnostico_requests ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit" ON public.diagnostico_requests FOR INSERT TO anon, authenticated
WITH CHECK (length(nome) BETWEEN 1 AND 200 AND length(email) BETWEEN 3 AND 255 AND length(whatsapp) BETWEEN 5 AND 40 AND coalesce(length(desafio),0) <= 3000);