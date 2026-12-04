"use client";

import {
  Suspense,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";

export type ThemeId = "1" | "2" | "3" | "4" | "5";

export type ThemeMeta = {
  id: ThemeId;
  short: string;
  label: string;
  description: string;
  mode: "dark" | "light";
  themeColor: string;
  swatchBg: string;
  swatchAccent: string;
};

export const THEMES: readonly ThemeMeta[] = [
  {
    id: "1",
    short: "1",
    label: "Classic",
    description: "Refined dark monochrome with crimson actions",
    mode: "dark",
    themeColor: "#131313",
    swatchBg: "#131313",
    swatchAccent: "#d6322a",
  },
  {
    id: "2",
    short: "2",
    label: "Minimal",
    description: "Warm alabaster editorial with serif headlines",
    mode: "light",
    themeColor: "#FAF9F6",
    swatchBg: "#FAF9F6",
    swatchAccent: "#171717",
  },
  {
    id: "3",
    short: "3",
    label: "Corporate",
    description: "British institutional navy and crisp white",
    mode: "light",
    themeColor: "#FFFFFF",
    swatchBg: "#0F1F36",
    swatchAccent: "#B91C1C",
  },
  {
    id: "4",
    short: "4",
    label: "Swiss",
    description: "Stark pure-white architectural grid precision",
    mode: "light",
    themeColor: "#FFFFFF",
    swatchBg: "#FFFFFF",
    swatchAccent: "#C81E1E",
  },
  {
    id: "5",
    short: "5",
    label: "Heritage",
    description: "Deep British pine, warm stone and muted brass",
    mode: "light",
    themeColor: "#F5F3EE",
    swatchBg: "#162420",
    swatchAccent: "#9A7B4F",
  },
] as const;

export function isValidTheme(v: string | null | undefined): v is ThemeId {
  return v === "1" || v === "2" || v === "3" || v === "4" || v === "5";
}

export function getThemeMeta(id: ThemeId): ThemeMeta {
  return THEMES.find((t) => t.id === id) ?? THEMES[0];
}

export const THEME_STORAGE_KEY = "pfm_theme";
export const THEME_COOKIE = "pfm_theme";

const useIsomorphicLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Runs synchronously in <head> before first paint so CSS tokens, data-theme,
 * data-mode ("dark" | "light") and color-scheme apply immediately with zero flash.
 */
export const themeBootstrap = `(function(){try{var ok=function(v){return v==='1'||v==='2'||v==='3'||v==='4'||v==='5';};var p=new URLSearchParams(location.search).get('theme');var t=ok(p)?p:localStorage.getItem('${THEME_STORAGE_KEY}');if(!ok(t)){var m=document.cookie.match(/(?:^|;\\s*)${THEME_COOKIE}=([1-5])/);t=m?m[1]:'1';}if(ok(p)){localStorage.setItem('${THEME_STORAGE_KEY}',t);document.cookie='${THEME_COOKIE}='+t+'; path=/; max-age=31536000; SameSite=Lax';}var mode=t==='1'?'dark':'light';document.documentElement.dataset.theme=t;document.documentElement.dataset.mode=mode;document.documentElement.style.colorScheme=mode;}catch(e){document.documentElement.dataset.theme='1';document.documentElement.dataset.mode='dark';}})();`;

type ThemeContextValue = {
  theme: ThemeId;
  themeMeta: ThemeMeta;
  setTheme: (next: ThemeId) => void;
  toggleTheme: () => void;
  /** True for all light-surface redesign themes ("2" | "3" | "4" | "5"). */
  isMinimal: boolean;
  isLight: boolean;
  ready: boolean;
};

const ThemeContext = createContext<ThemeContextValue>({
  theme: "1",
  themeMeta: THEMES[0],
  setTheme: () => {},
  toggleTheme: () => {},
  isMinimal: false,
  isLight: false,
  ready: false,
});

function applyDomTheme(t: ThemeId) {
  if (typeof document === "undefined") return;
  const meta = getThemeMeta(t);
  document.documentElement.dataset.theme = t;
  document.documentElement.dataset.mode = meta.mode;
  document.documentElement.style.colorScheme = meta.mode;
  const tag = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (tag) {
    tag.content = meta.themeColor;
  }
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, t);
    document.cookie = `${THEME_COOKIE}=${t}; path=/; max-age=31536000; SameSite=Lax`;
  } catch {
    // Storage blocked in private browsing; DOM attributes still apply.
  }
}

function readInitialTheme(): ThemeId {
  if (typeof document === "undefined") return "1";
  const attr = document.documentElement.dataset.theme;
  if (isValidTheme(attr)) return attr;
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (isValidTheme(saved)) return saved;
  } catch {
    // ignore
  }
  return "1";
}

function ThemeQuerySync({ onSync }: { onSync: (t: ThemeId) => void }) {
  const params = useSearchParams();
  const q = params.get("theme");

  useEffect(() => {
    if (isValidTheme(q)) {
      onSync(q);
    }
  }, [q, onSync]);

  return null;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("1");
  const [ready, setReady] = useState(false);
  const pathname = usePathname();

  useIsomorphicLayoutEffect(() => {
    const initial = readInitialTheme();
    setThemeState(initial);
    applyDomTheme(initial);
    setReady(true);
  }, []);

  // Re-assert DOM attributes on every route change & theme update so HMR/RSC
  // reconciliations can never desynchronise CSS tokens from React theme state.
  useIsomorphicLayoutEffect(() => {
    if (!ready) return;
    applyDomTheme(theme);
  }, [theme, pathname, ready]);

  const setTheme = useCallback((next: ThemeId) => {
    setThemeState(next);
    applyDomTheme(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const idx = THEMES.findIndex((t) => t.id === prev);
      const next = THEMES[(idx + 1) % THEMES.length].id;
      applyDomTheme(next);
      return next;
    });
  }, []);

  const themeMeta = getThemeMeta(theme);
  const isLight = themeMeta.mode === "light";

  return (
    <ThemeContext.Provider
      value={{
        theme,
        themeMeta,
        setTheme,
        toggleTheme,
        isMinimal: isLight,
        isLight,
        ready,
      }}
    >
      <Suspense fallback={null}>
        <ThemeQuerySync onSync={setTheme} />
      </Suspense>
      <div data-site-theme={theme} data-site-mode={themeMeta.mode} className="min-h-dvh">
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useSiteTheme() {
  return useContext(ThemeContext);
}
