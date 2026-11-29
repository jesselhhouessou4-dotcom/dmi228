-- Délai de livraison affiché (modifiable en admin) + verrou des commandes individuelles.
ALTER TABLE public.shop_settings ADD COLUMN IF NOT EXISTS eta_minutes integer NOT NULL DEFAULT 30 CHECK (eta_minutes BETWEEN 5 AND 240);
ALTER TABLE public.shop_settings ADD COLUMN IF NOT EXISTS individual_locked boolean NOT NULL DEFAULT false;

-- Quand le verrou est actif, seules les commandes groupées sont acceptées (contrôle côté base de données).
CREATE OR REPLACE FUNCTION public.block_locked_individual_orders() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE locked boolean; BEGIN
 IF new.order_type IS DISTINCT FROM 'group' THEN
  SELECT individual_locked INTO locked FROM public.shop_settings WHERE id=1;
  IF coalesce(locked,false) THEN RAISE EXCEPTION 'Les commandes individuelles sont fermées pour le moment. Seules les commandes groupées sont possibles.'; END IF;
 END IF;
 RETURN new; END $$;
DROP TRIGGER IF EXISTS block_locked_individual_orders ON public.orders;
CREATE TRIGGER block_locked_individual_orders BEFORE INSERT ON public.orders FOR EACH ROW EXECUTE FUNCTION public.block_locked_individual_orders();
