"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type Badge = {
  name: string;
  description: string;
  requirement: string;
  tier: "bronze" | "silver" | "gold" | "diamond";
  symbol: "mountain" | "forest" | "beach" | "streak" | "compass" | "legend";
};

export default function BadgesPage() {
  const router = useRouter();
  const [earnedBadges, setEarnedBadges] = useState<string[]>([]);
  const [pageIndex, setPageIndex] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem("oq_badges");
    if (saved) {
      setEarnedBadges(JSON.parse(saved));
    }
  }, []);

  const badges: Badge[] = [
    {
      name: "First Quest",
      description: "Complete your first outdoor challenge.",
      requirement: "Complete 1 quest",
      tier: "bronze",
      symbol: "compass",
    },
    {
      name: "Getting Started",
      description: "Build early momentum on your journey.",
      requirement: "Complete 3 quests",
      tier: "bronze",
      symbol: "forest",
    },
    {
      name: "Path Finder",
      description: "Find your rhythm with short adventures.",
      requirement: "Complete 5 easy quests",
      tier: "bronze",
      symbol: "mountain",
    },
    {
      name: "Fresh Air Club",
      description: "Step outside more often.",
      requirement: "Go outdoors 7 times",
      tier: "bronze",
      symbol: "forest",
    },
    {
      name: "Explorer",
      description: "Earn enough points to prove your progress.",
      requirement: "Reach 200 points",
      tier: "silver",
      symbol: "mountain",
    },
    {
      name: "Trail Tracker",
      description: "Keep moving forward one quest at a time.",
      requirement: "Complete 5 quests",
      tier: "silver",
      symbol: "compass",
    },
    {
      name: "Park Wanderer",
      description: "Make green spaces part of your routine.",
      requirement: "Visit a park 5 times",
      tier: "silver",
      symbol: "forest",
    },
    {
      name: "Scenic Route",
      description: "Choose adventure over shortcuts.",
      requirement: "Complete 3 medium quests",
      tier: "silver",
      symbol: "mountain",
    },
    {
      name: "3 Day Streak",
      description: "Stay consistent and keep showing up.",
      requirement: "Complete 3 quests in a row",
      tier: "gold",
      symbol: "streak",
    },
    {
      name: "Beach Ruler",
      description: "Claim the coastline as your territory.",
      requirement: "Visit the beach 4 times",
      tier: "gold",
      symbol: "beach",
    },
    {
      name: "Sun Chaser",
      description: "Catch the best light outdoors.",
      requirement: "Complete 3 sunset quests",
      tier: "gold",
      symbol: "streak",
    },
    {
      name: "Weekend Adventurer",
      description: "Own your weekends with exploration.",
      requirement: "Complete 8 weekend quests",
      tier: "gold",
      symbol: "compass",
    },
    {
      name: "Ultimate Explorer",
      description: "Master everything and unlock the collection.",
      requirement: "Unlock all core badges",
      tier: "diamond",
      symbol: "legend",
    },
    {
      name: "Legend Walker",
      description: "Leave a trail worth following.",
      requirement: "Earn 600 points",
      tier: "diamond",
      symbol: "mountain",
    },
    {
      name: "Summit Soul",
      description: "Reach the highest tier of commitment.",
      requirement: "Complete 10 hard quests",
      tier: "diamond",
      symbol: "legend",
    },
    {
      name: "Compass Crown",
      description: "Lead the way for every explorer.",
      requirement: "Unlock 12 badges",
      tier: "diamond",
      symbol: "compass",
    },
  ];

  const pages = useMemo(() => {
    return [
      {
        title: "Bronze Badges",
        subtitle: "Starter achievements for your first outdoor wins.",
        tier: "bronze" as const,
        badges: badges.filter((b) => b.tier === "bronze"),
      },
      {
        title: "Silver Badges",
        subtitle: "Progress rewards for building momentum outdoors.",
        tier: "silver" as const,
        badges: badges.filter((b) => b.tier === "silver"),
      },
      {
        title: "Gold Badges",
        subtitle: "Stronger milestones for dedicated adventurers.",
        tier: "gold" as const,
        badges: badges.filter((b) => b.tier === "gold"),
      },
      {
        title: "Diamond Badges",
        subtitle: "Rare rewards for true Outside Quest legends.",
        tier: "diamond" as const,
        badges: badges.filter((b) => b.tier === "diamond"),
      },
    ];
  }, []);

  const currentPage = pages[pageIndex];

  const getTierColors = (tier: Badge["tier"]) => {
    switch (tier) {
      case "bronze":
        return {
          border: "#9a6130",
          bg: "linear-gradient(135deg, #f6eadf 0%, #e7c7a7 100%)",
          cardBg: "#fffaf5",
          soft: "#6f431d",
          ring: "rgba(154, 97, 48, 0.22)",
        };
      case "silver":
        return {
          border: "#8fa0b2",
          bg: "linear-gradient(135deg, #eef3f7 0%, #d9e2ea 100%)",
          cardBg: "#fbfdff",
          soft: "#4b5a6c",
          ring: "rgba(143, 160, 178, 0.24)",
        };
      case "gold":
        return {
          border: "#c89a17",
          bg: "linear-gradient(135deg, #fff7dc 0%, #f7dd81 100%)",
          cardBg: "#fffdf5",
          soft: "#7a5a00",
          ring: "rgba(200, 154, 23, 0.22)",
        };
      case "diamond":
        return {
          border: "#4f8ee8",
          bg: "linear-gradient(135deg, #eef6ff 0%, #cfe4ff 100%)",
          cardBg: "#f8fbff",
          soft: "#1f5ca8",
          ring: "rgba(79, 142, 232, 0.22)",
        };
    }
  };

  const renderSymbol = (symbol: Badge["symbol"]) => {
    switch (symbol) {
      case "mountain":
        return (
          <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
            <path d="M10 50L28 22L38 36L45 28L54 50H10Z" stroke="currentColor" strokeWidth="3" fill="none" />
            <path d="M24 50L34 34L38 40L42 34L48 50" stroke="currentColor" strokeWidth="3" fill="none" />
          </svg>
        );
      case "forest":
        return (
          <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
            <path d="M20 51V42M20 42L12 42L20 28L28 42L20 42Z" stroke="currentColor" strokeWidth="3" />
            <path d="M42 51V38M42 38L33 38L42 22L51 38L42 38Z" stroke="currentColor" strokeWidth="3" />
          </svg>
        );
      case "beach":
        return (
          <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
            <path d="M10 42C16 39 22 39 28 42C34 45 40 45 46 42C50 40 54 40 58 42" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M14 30C19 27 24 27 29 30C34 33 39 33 44 30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <circle cx="48" cy="18" r="5" stroke="currentColor" strokeWidth="3" />
          </svg>
        );
      case "streak":
        return (
          <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
            <path d="M34 10L18 34H30L26 54L46 28H34L34 10Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        );
      case "compass":
        return (
          <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
            <circle cx="32" cy="32" r="20" stroke="currentColor" strokeWidth="3" />
            <path d="M39 25L35 35L25 39L29 29L39 25Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        );
      case "legend":
        return (
          <svg width="44" height="44" viewBox="0 0 64 64" fill="none">
            <path d="M32 10L39 24L54 26L43 37L46 52L32 45L18 52L21 37L10 26L25 24L32 10Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
          </svg>
        );
    }
  };

  const tierStyle = getTierColors(currentPage.tier);

  const goPrev = () => setPageIndex((p) => Math.max(0, p - 1));
  const goNext = () => setPageIndex((p) => Math.min(pages.length - 1, p + 1));

  return (
    <div
      style={{
        background: "linear-gradient(180deg, #eef2f1 0%, #e7eeeb 100%)",
        minHeight: "100vh",
        padding: 24,
        color: "#111827",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto 24px auto",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap",
        }}
      >
        <div>
          <div
            style={{
              fontSize: 13,
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: 1,
              color: "#2e7d32",
              marginBottom: 4,
            }}
          >
            Reward Collection
          </div>
          <h1 style={{ margin: 0, fontSize: 36, fontWeight: 800 }}>
            Badge Book
          </h1>
          <p style={{ margin: "8px 0 0 0", color: "#64748b", fontSize: 17 }}>
            Earn outdoor badges as you explore trails, beaches, parks, and daily quests.
          </p>
        </div>

        <button
          onClick={() => router.push("/dashboard")}
          style={{
            padding: "10px 16px",
            borderRadius: 12,
            background: "#2e7d32",
            color: "white",
            border: "none",
            fontWeight: 700,
            cursor: "pointer",
          }}
        >
          Back
        </button>
      </div>

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          background: "rgba(255,255,255,0.97)",
          borderRadius: 28,
          boxShadow: "0 18px 50px rgba(15,23,42,0.08)",
          border: "1px solid rgba(15,23,42,0.06)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "22px 24px",
            borderBottom: "1px solid #e5ece8",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
            background: tierStyle.bg,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 0.8,
                color: tierStyle.soft,
                marginBottom: 4,
              }}
            >
              Page {pageIndex + 1} of {pages.length}
            </div>
            <div style={{ fontSize: 30, fontWeight: 800 }}>{currentPage.title}</div>
            <div style={{ color: "#475569", marginTop: 4 }}>{currentPage.subtitle}</div>
          </div>

          <div
            style={{
              display: "flex",
              gap: 10,
              alignItems: "center",
            }}
          >
            <button
              onClick={goPrev}
              disabled={pageIndex === 0}
              style={{
                ...pageBtn,
                opacity: pageIndex === 0 ? 0.45 : 1,
                cursor: pageIndex === 0 ? "not-allowed" : "pointer",
              }}
            >
              ← Prev
            </button>

            <button
              onClick={goNext}
              disabled={pageIndex === pages.length - 1}
              style={{
                ...pageBtn,
                opacity: pageIndex === pages.length - 1 ? 0.45 : 1,
                cursor: pageIndex === pages.length - 1 ? "not-allowed" : "pointer",
              }}
            >
              Next →
            </button>
          </div>
        </div>

        <div style={{ padding: 24 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 20,
            }}
          >
            {currentPage.badges.map((badge, i) => {
              const unlocked = earnedBadges.includes(badge.name);
              const colors = getTierColors(badge.tier);

              return (
                <div
                  key={i}
                  style={{
                    borderRadius: 24,
                    padding: 20,
                    border: `2px solid ${colors.border}`,
                    background: unlocked ? colors.cardBg : "#f8fafc",
                    boxShadow: unlocked
                      ? "0 12px 28px rgba(15,23,42,0.08)"
                      : "0 8px 18px rgba(15,23,42,0.04)",
                    opacity: unlocked ? 1 : 0.76,
                    transition: "0.2s",
                    minHeight: 280,
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    position: "relative",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: -40,
                      right: -40,
                      width: 110,
                      height: 110,
                      borderRadius: "50%",
                      background: colors.ring,
                    }}
                  />

                  <div>
                    <div
                      style={{
                        width: 92,
                        height: 92,
                        borderRadius: 24,
                        display: "grid",
                        placeItems: "center",
                        marginBottom: 16,
                        background: unlocked
                          ? `linear-gradient(145deg, rgba(255,255,255,0.92), rgba(255,255,255,0.55))`
                          : "#e5e7eb",
                        border: `2px solid ${colors.border}`,
                        boxShadow: unlocked
                          ? "0 8px 18px rgba(0,0,0,0.10), inset 0 0 20px rgba(255,255,255,0.25)"
                          : "none",
                        color: colors.soft,
                      }}
                    >
                      {renderSymbol(badge.symbol)}
                    </div>

                    <h3
                      style={{
                        margin: "0 0 8px 0",
                        fontWeight: 800,
                        fontSize: 22,
                      }}
                    >
                      {badge.name}
                    </h3>

                    <p
                      style={{
                        margin: "0 0 10px 0",
                        color: "#334155",
                        lineHeight: 1.5,
                      }}
                    >
                      {badge.description}
                    </p>

                    <div
                      style={{
                        fontSize: 14,
                        color: "#64748b",
                        lineHeight: 1.5,
                      }}
                    >
                      Requirement: {badge.requirement}
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: 18,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      width: "fit-content",
                      padding: "10px 14px",
                      borderRadius: 999,
                      background: unlocked ? "rgba(255,255,255,0.85)" : "#eef2f7",
                      fontWeight: 700,
                      color: unlocked ? "#166534" : "#6b7280",
                      border: `1px solid ${unlocked ? colors.border : "#d1d5db"}`,
                    }}
                  >
                    {unlocked ? "Unlocked" : "Locked"}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: 10,
              marginTop: 26,
            }}
          >
            {pages.map((_, i) => (
              <button
                key={i}
                onClick={() => setPageIndex(i)}
                style={{
                  width: 12,
                  height: 12,
                  borderRadius: "50%",
                  border: "none",
                  cursor: "pointer",
                  background: i === pageIndex ? "#2e7d32" : "#cbd5e1",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const pageBtn: React.CSSProperties = {
  padding: "10px 14px",
  borderRadius: 12,
  border: "1px solid #dbe5df",
  background: "white",
  color: "#0f172a",
  fontWeight: 700,
};