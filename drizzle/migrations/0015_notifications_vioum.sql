-- Notifications client : messages plus courts et plus dynamiques (texte seulement, même logique qu'avant).
CREATE OR REPLACE FUNCTION public.notify_customer_order() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path=public AS $$ DECLARE label text; msg text; BEGIN
 IF new.user_id IS NULL THEN RETURN new; END IF;
 IF TG_OP='UPDATE' THEN IF new.status IS NOT DISTINCT FROM old.status THEN RETURN new; END IF; END IF;
 label:=CASE new.status WHEN 'nouvelle' THEN '⚡ Commande reçue' WHEN 'en_preparation' THEN 'En préparation' WHEN 'en_livraison' THEN '⚡ En route !' WHEN 'livrée' THEN 'Livrée' WHEN 'annulée' THEN 'Annulée' ELSE new.status END;
 msg:=CASE new.status
  WHEN 'nouvelle' THEN 'Commande '||coalesce(new.order_number,'')||' : bien reçue, on s''en occupe tout de suite.'
  WHEN 'en_preparation' THEN 'Commande '||coalesce(new.order_number,'')||' : on la prépare à toute vitesse.'
  WHEN 'en_livraison' THEN 'Commande '||coalesce(new.order_number,'')||' : ta commande est en route, prépare-toi !'
  WHEN 'livrée' THEN 'Commande '||coalesce(new.order_number,'')||' : livrée. Bon appétit !'
  WHEN 'annulée' THEN 'Commande '||coalesce(new.order_number,'')||' : annulée'||CASE WHEN new.cancelled_by='admin' THEN ' par notre équipe'||CASE WHEN nullif(new.cancel_reason,'') IS NOT NULL THEN ' — '||new.cancel_reason ELSE '' END ELSE '' END
  ELSE 'Commande '||coalesce(new.order_number,'')||' : '||new.status END;
 INSERT INTO public.customer_notifications(user_id,order_id,title,message) VALUES(new.user_id,new.id,label,msg);
 RETURN new; END $$;
