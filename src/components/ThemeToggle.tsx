import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Bascule thème sombre (par défaut) / thème clair ; le choix est mémorisé sur l'appareil. */
export function ThemeToggle() {
  const [sombre, setSombre] = useState(true);
  useEffect(() => { setSombre(document.documentElement.classList.contains("dark")); }, []);
  const basculer = () => {
    const v = !sombre;
    setSombre(v);
    document.documentElement.classList.toggle("dark", v);
    try { localStorage.setItem("theme", v ? "dark" : "light"); } catch { /* stockage indisponible */ }
  };
  return (
    <Button type="button" variant="ghost" size="icon" className="text-brand-foreground" onClick={basculer} title={sombre ? "Passer au thème clair" : "Passer au thème sombre"} aria-label={sombre ? "Passer au thème clair" : "Passer au thème sombre"}>
      {sombre ? <Sun /> : <Moon />}
    </Button>
  );
}
