import { useEffect, useState } from "react";

import { getLang, isLang, markReady, type Lang } from "@/lib/i18n";

/**
 * Devuelve el idioma activo y se vuelve a renderizar cuando el script de
 * i18n aplica un cambio (selector, IP o preferencia guardada).
 *
 * El primer render siempre es `es` y usa los textos de respaldo para que la
 * hidratación coincida con el HTML generado por Astro; el idioma real y el
 * diccionario completo se aplican justo después de montar.
 */
export function useLang(): Lang {
  const [lang, setLang] = useState<Lang>("es");
  // Fuerza un render tras hidratar, aunque el idioma siga siendo `es`.
  const [, setMounted] = useState(false);

  useEffect(() => {
    markReady();
    setMounted(true);

    const sync = () => setLang(getLang());

    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<{ lang?: unknown }>).detail;
      if (isLang(detail?.lang)) setLang(detail.lang);
      else sync();
    };

    window.addEventListener("sederg:lang", onChange);
    sync();

    return () => window.removeEventListener("sederg:lang", onChange);
  }, []);

  return lang;
}
