import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

/** Réglages de la boutique (même clé de cache que l'admin et la page de commande). */
export function useShopSettings() {
  return useQuery({
    queryKey: ["shop-settings"],
    queryFn: async () => (await supabase.from("shop_settings").select("*").eq("id", 1).maybeSingle()).data,
  });
}
