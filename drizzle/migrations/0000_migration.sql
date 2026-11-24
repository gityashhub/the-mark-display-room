CREATE TABLE public.trade_inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  full_name text NOT NULL CHECK (char_length(full_name) BETWEEN 1 AND 120),
  company_name text NOT NULL CHECK (char_length(company_name) BETWEEN 1 AND 160),
  email text NOT NULL CHECK (char_length(email) <= 255 AND email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text NOT NULL CHECK (char_length(phone) BETWEEN 5 AND 30),
  country text NOT NULL CHECK (char_length(country) BETWEEN 1 AND 80),
  buyer_type text NOT NULL CHECK (buyer_type IN ('Importer','Wholesaler','Distributor','Retailer','Other')),
  product text NOT NULL CHECK (product IN ('Banana','Pomegranate','Onion','Chilli','Multiple Products')),
  quantity text CHECK (quantity IS NULL OR char_length(quantity) <= 60),
  quantity_unit text CHECK (quantity_unit IS NULL OR quantity_unit IN ('KG','MT','Containers','Other')),
  packaging text CHECK (packaging IS NULL OR char_length(packaging) <= 500),
  destination text CHECK (destination IS NULL OR char_length(destination) <= 160),
  timeline text CHECK (timeline IS NULL OR char_length(timeline) <= 120),
  message text CHECK (message IS NULL OR char_length(message) <= 2000)
);
GRANT INSERT ON public.trade_inquiries TO anon, authenticated;
GRANT ALL ON public.trade_inquiries TO service_role;
ALTER TABLE public.trade_inquiries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can submit a trade inquiry" ON public.trade_inquiries FOR INSERT TO anon, authenticated WITH CHECK (true);