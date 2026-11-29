-- Sécurité : numéros de commande impossibles à deviner (préfixe DMI- conservé) + fin de l'accès libre aux anciennes commandes à numéro séquentiel.

-- 1) Nouveaux numéros : DMI- + 8 caractères aléatoires (sans 0/O/1/I pour éviter les confusions), ex. DMI-7K3Q9M2X.
CREATE OR REPLACE FUNCTION public.gen_order_number() RETURNS text LANGUAGE plpgsql VOLATILE SECURITY DEFINER SET search_path=public AS $$
DECLARE alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; b bytea; code text; i int;
BEGIN
 LOOP
  b := decode(replace(gen_random_uuid()::text,'-',''),'hex');
  code := '';
  FOR i IN 0..7 LOOP code := code || substr(alphabet, (get_byte(b,i) % 32) + 1, 1); END LOOP;
  EXIT WHEN NOT EXISTS (SELECT 1 FROM public.orders WHERE order_number = 'DMI-' || code);
 END LOOP;
 RETURN 'DMI-' || code;
END $$;
ALTER TABLE public.orders ALTER COLUMN order_number SET DEFAULT public.gen_order_number();

-- 2) Suivi : une commande passée sans compte n'est consultable que si son numéro est aléatoire.
--    Les anciens numéros séquentiels (DMI-1058…) restent visibles uniquement par leur propriétaire (compte) et par l'admin.
CREATE OR REPLACE FUNCTION public.track_order(_number text) RETURNS TABLE(order_number text,status text,items jsonb,total integer,delivery_location text,order_type text,scheduled_at timestamptz,payment_method text,cancel_reason text,cancelled_by text,created_at timestamptz) LANGUAGE sql STABLE SECURITY DEFINER SET search_path=public AS $$
 SELECT o.order_number,o.status,o.items,o.total,o.delivery_location,o.order_type,o.scheduled_at,o.payment_method,o.cancel_reason,o.cancelled_by,o.created_at
 FROM public.orders o
 WHERE o.order_number = upper(trim(_number))
  AND ( o.user_id = auth.uid()
     OR public.has_role(auth.uid(),'admin')
     OR (o.user_id IS NULL AND o.order_number !~ '^DMI-[0-9]{1,6}$') )
 LIMIT 1
$$;

-- 3) Annulation : même règle (plus d'annulation de la commande d'un autre en devinant son numéro).
CREATE OR REPLACE FUNCTION public.cancel_order_client(_number text,_reason text) RETURNS void LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE n int; BEGIN
 UPDATE public.orders SET status='annulée',cancelled_by='client',cancel_reason=nullif(left(trim(coalesce(_reason,'')),300),'')
 WHERE order_number=upper(trim(_number)) AND status='nouvelle'
  AND ( user_id = auth.uid() OR (user_id IS NULL AND order_number !~ '^DMI-[0-9]{1,6}$') );
 GET DIAGNOSTICS n=ROW_COUNT; IF n=0 THEN RAISE EXCEPTION 'Ta commande est déjà en préparation, contacte-nous au 99 84 85 22'; END IF; END $$;
