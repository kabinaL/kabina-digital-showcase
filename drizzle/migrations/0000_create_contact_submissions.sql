CREATE TABLE public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

GRANT INSERT ON public.contact_submissions TO anon;
GRANT ALL ON public.contact_submissions TO service_role;

ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can send a contact message"
ON public.contact_submissions
FOR INSERT TO anon
WITH CHECK (
  char_length(name) between 1 and 100
  and char_length(email) between 3 and 255
  and char_length(subject) between 1 and 150
  and char_length(message) between 1 and 1000
);