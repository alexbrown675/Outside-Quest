"use client";

import { usePathname, useRouter } from "next/navigation";

export default function MobileNav() {
  const router = useRouter();
  const pathname = usePathname();

  const navItems = [
    { name: "Home", path: "/dashboard", icon: "🏕️" },
    { name: "Quests", path: "/quests", icon: "🧭" },
    { name: "Badges", path: "/badges", icon: "🏅" },
    { name: "Gallery", path: "/gallery", icon: "📸" },
    { name: "Settings", path: "/settings", icon: "⚙️" },
  ];

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        height: "78px",
        background: "rgba(18, 27, 22, 0.96)",
        backdropFilter: "blur(18px)",
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        borderTop: "1px solid rgba(255,255,255,0.08)",
        zIndex: 9999,
      }}
    >
      {navItems.map((item) => {
        const active = pathname === item.path;

        return (
          <button
            key={item.path}
            onClick={() => router.push(item.path)}
            style={{
              background: "transparent",
              border: "none",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              color: active ? "#7CFFB2" : "#d7e4db",
              fontSize: "12px",
              cursor: "pointer",
              gap: "4px",
              fontWeight: active ? 700 : 500,
            }}
          >
            <span style={{ fontSize: "22px" }}>{item.icon}</span>
            {item.name}
          </button>
        );
      })}
    </div>
  );
}