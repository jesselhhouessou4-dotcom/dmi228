import { Lock, Zap } from "lucide-react";
import { useShopSettings } from "@/lib/shop-settings";

/** Pastille « ⚡ Livré en ~30 min » : le délai se règle dans l'espace admin (onglet Horaires). Masquée quand les commandes individuelles sont verrouillées. */
export function DeliveryBadge({ className = "" }: { className?: string }) {
  const { data } = useShopSettings();
  if (data?.individual_locked) return null;
  const eta = data?.eta_minutes ?? 30;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3 py-1 text-sm font-bold text-primary ${className}`}>
      <Zap className="size-4" />Livré en ~{eta} min
    </span>
  );
}

/** Bandeau affiché quand les commandes individuelles sont verrouillées (seules les commandes groupées restent ouvertes). */
export function LockNotice({ className = "" }: { className?: string }) {
  const { data } = useShopSettings();
  if (!data?.individual_locked) return null;
  return (
    <p className={`flex items-start gap-2 rounded-2xl border border-primary/40 bg-primary/10 p-3 text-sm font-semibold text-foreground ${className}`}>
      <Lock className="mt-0.5 size-4 shrink-0 text-primary" />
      <span>Les commandes individuelles sont fermées pour le moment. Les commandes groupées restent ouvertes.</span>
    </p>
  );
}
