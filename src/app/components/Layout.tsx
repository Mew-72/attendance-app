import { useRef, useCallback } from "react";
import { Outlet, useNavigate, useLocation } from "react-router";
import { Home, AlignJustify, Calendar, Settings } from "lucide-react";
import { AppProvider, useApp } from "../context/AppContext";

const tabs = [
  { path: "/", label: "HOME", icon: Home },
  { path: "/subjects", label: "SUBJECTS", icon: AlignJustify },
  { path: "/today", label: "TODAY", icon: Calendar },
  { path: "/settings", label: "SETTINGS", icon: Settings },
];

const SWIPE_THRESHOLD = 50; // minimum px to count as swipe
const SWIPE_MAX_Y = 80;     // max vertical movement to still count as horizontal swipe

function LayoutInner() {
  const navigate = useNavigate();
  const location = useLocation();
  const { settings } = useApp();

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const isActive = (path: string) => {
    if (path === "/") return location.pathname === "/";
    return location.pathname.startsWith(path);
  };

  // Hide bottom nav on add subject page and subject detail
  const hideNav =
    location.pathname === "/subjects/add" ||
    (location.pathname.startsWith("/subjects/") && location.pathname !== "/subjects");

  // Find current tab index from pathname
  const getCurrentTabIndex = useCallback(() => {
    if (location.pathname === "/") return 0;
    const idx = tabs.findIndex((t) => t.path !== "/" && location.pathname.startsWith(t.path));
    return idx >= 0 ? idx : -1;
  }, [location.pathname]);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      if (!touchStart.current) return;
      const dx = e.changedTouches[0].clientX - touchStart.current.x;
      const dy = Math.abs(e.changedTouches[0].clientY - touchStart.current.y);
      touchStart.current = null;

      // Only count horizontal swipes (not vertical scrolling)
      if (dy > SWIPE_MAX_Y || Math.abs(dx) < SWIPE_THRESHOLD) return;

      // Don't swipe on sub-pages (detail, add)
      if (hideNav) return;

      const currentIdx = getCurrentTabIndex();
      if (currentIdx < 0) return;

      if (dx < -SWIPE_THRESHOLD && currentIdx < tabs.length - 1) {
        // Swipe left → next tab
        navigate(tabs[currentIdx + 1].path);
      } else if (dx > SWIPE_THRESHOLD && currentIdx > 0) {
        // Swipe right → previous tab
        navigate(tabs[currentIdx - 1].path);
      }
    },
    [navigate, getCurrentTabIndex, hideNav]
  );

  return (
    <div
      className={`flex flex-col w-full font-['Inter',sans-serif] ${settings.darkMode ? "dark" : ""}`}
      style={{ height: "100dvh", maxHeight: "100dvh" }}
    >
      {/* Scrollable content area — takes all remaining space above the nav */}
      <div
        className="flex-1 overflow-y-auto overflow-x-hidden bg-[#f8f9fa] dark:bg-[#0c0f14]"
        style={{ WebkitOverflowScrolling: "touch" }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div style={{ paddingBottom: hideNav ? "0px" : "82px" }}>
          <Outlet />
        </div>
      </div>

      {/* Fixed bottom navigation — always anchored to the bottom */}
      {!hideNav && (
        <nav
          className="shrink-0 backdrop-blur-[16px] bg-[rgba(255,255,255,0.92)] dark:bg-[rgba(15,18,24,0.92)] border-t border-[#f1f5f9] dark:border-[rgba(255,255,255,0.06)] z-50"
          style={{
            position: "fixed",
            bottom: 0,
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "448px",
            paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))",
            paddingTop: "12px",
            paddingLeft: "32px",
            paddingRight: "32px",
            boxSizing: "border-box",
          }}
        >
          <div className="flex items-center justify-between">
            {tabs.map((tab) => {
              const active = isActive(tab.path);
              const Icon = tab.icon;
              return (
                <button
                  key={tab.path}
                  onClick={() => navigate(tab.path)}
                  className="flex flex-col gap-[6px] items-center bg-transparent border-none cursor-pointer p-0"
                  style={{ WebkitTapHighlightColor: "transparent" }}
                >
                  <Icon
                    size={20}
                    strokeWidth={active ? 2.5 : 2}
                    color={active ? "#47A7EB" : settings.darkMode ? "#64748B" : "#94A3B8"}
                  />
                  <span
                    style={{
                      fontSize: "10px",
                      fontWeight: 700,
                      color: active ? "#47A7EB" : settings.darkMode ? "#64748B" : "#94A3B8",
                      lineHeight: "15px",
                      letterSpacing: "0.5px",
                      textTransform: "uppercase" as const,
                    }}
                  >
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
}

export default function Layout() {
  return (
    <AppProvider>
      <LayoutInner />
    </AppProvider>
  );
}
