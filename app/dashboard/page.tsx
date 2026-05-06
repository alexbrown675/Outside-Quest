"use client";

export const dynamic = "force-dynamic";

import { useEffect, useMemo, useState } from "react";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { useRouter } from "next/navigation";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

type Quest = {
  title: string;
  points: string;
  difficulty: string;
  time: string;
  type?: string;
  image?: string;
  locationHint?: string;
};

type UserStats = {
  points?: number;
  streak?: number;
  badges?: string[];
  completedQuests?: string[];
};

const generatePersonalizedQuests = (profile: any): Quest[] => {
  const hobbies = profile?.hobbies || [];
  const exercise = profile?.exerciseStyles || [];
  const extras = profile?.extraInfo || [];

  const generated: Quest[] = [];

  if (hobbies.includes("Photography")) {
    generated.push({
      title: "Capture a sunset photo",
      points: "40",
      difficulty: "Easy",
      time: "20 mins",
      type: "Photography",
      image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      locationHint: "Beach or lookout",
    });
  }

  if (hobbies.includes("Art") || hobbies.includes("Sketching")) {
    generated.push({
      title: "Sketch a natural landscape",
      points: "50",
      difficulty: "Medium",
      time: "30 mins",
      type: "Creative",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
      locationHint: "Park or quiet outdoor area",
    });
  }

  if (exercise.includes("Walking") || exercise.includes("Dog walks")) {
    generated.push({
      title: "Take a 25 minute outdoor walk",
      points: "35",
      difficulty: "Easy",
      time: "25 mins",
      type: "Walking",
      image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
      locationHint: "Nearby walking track",
    });
  }

  if (exercise.includes("Running")) {
    generated.push({
      title: "Complete a scenic outdoor run",
      points: "60",
      difficulty: "Hard",
      time: "45 mins",
      type: "Fitness",
      image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5",
      locationHint: "Trail or beach path",
    });
  }

  if (extras.includes("I have a dog")) {
    generated.push({
      title: "Explore a new dog-friendly park",
      points: "45",
      difficulty: "Easy",
      time: "30 mins",
      type: "Adventure",
      image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
      locationHint: "Dog park nearby",
    });
  }

  generated.push({
    title: "Watch the sunset outdoors",
    points: "25",
    difficulty: "Easy",
    time: "15 mins",
    type: "Mindfulness",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
    locationHint: "Quiet outdoor location",
  });

  return generated;
};

export default function Dashboard() {
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<User | null>(null);
  const [displayName, setDisplayName] = useState("Explorer");
  const [profileImage, setProfileImage] = useState("");
  const [stats, setStats] = useState<UserStats>({});
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [quests, setQuests] = useState<Quest[]>([]);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (!firebaseUser) {
        router.replace("/");
        return;
      }

      setUser(firebaseUser);

      const userSnap = await getDoc(doc(db, "users", firebaseUser.uid));

      if (userSnap.exists()) {
        const data = userSnap.data();

        setDisplayName(
          data.username ||
            firebaseUser.displayName ||
            firebaseUser.email?.split("@")[0] ||
            "Explorer"
        );

        setProfileImage(data.profileImage || "");

        setStats({
          points: data.points || 0,
          streak: data.stats?.streak || 0,
          badges: data.badges || [],
          completedQuests: data.completedQuests || [],
        });

        setQuests(generatePersonalizedQuests(data.onboarding || {}));
      } else {
        setDisplayName(
          firebaseUser.displayName ||
            firebaseUser.email?.split("@")[0] ||
            "Explorer"
        );

        setQuests(generatePersonalizedQuests({}));
      }

      setLoading(false);
    });

    return () => unsub();
  }, [router]);

  const rank = useMemo(() => {
    const points = stats.points || 0;
    if (points >= 600) return "Elite Explorer";
    if (points >= 400) return "Trailblazer";
    if (points >= 200) return "Explorer";
    return "Beginner";
  }, [stats.points]);

  const logout = async () => {
    await signOut(auth);
    router.push("/");
  };

  if (loading || !user) return null;

  return (
    <main style={page}>
      <header style={topBar}>
        <div style={brandWrap}>
          <div style={logoMark}>OQ</div>
          <div>
            <div style={brandTitle}>Outside Quest</div>
            <div style={brandSub}>Explore more. Live better.</div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 10, position: "relative" }}>
          <button onClick={() => router.push("/profile")} style={profileBtn}>
            {profileImage ? (
              <img src={profileImage} alt="Profile" style={profileThumb} />
            ) : (
              <div style={profilePlaceholder}>
                {displayName.slice(0, 1).toUpperCase()}
              </div>
            )}
            Profile
          </button>

          <button onClick={() => setSettingsOpen(!settingsOpen)} style={topBtn}>
            Settings
          </button>

          <button onClick={logout} style={logoutBtn}>
            Logout
          </button>

          {settingsOpen && (
            <div style={settingsMenu}>
              <button onClick={() => router.push("/profile")} style={menuBtn}>
                Profile
              </button>
              <button onClick={() => router.push("/settings")} style={menuBtn}>
                Settings
              </button>
              <button onClick={() => router.push("/onboarding")} style={menuBtn}>
                Edit preferences
              </button>
              <button onClick={logout} style={{ ...menuBtn, color: "#b42318" }}>
                Sign out
              </button>
            </div>
          )}
        </div>
      </header>

      <section style={hero}>
        <div style={heroOverlay}>
          <div style={profileHeroRow}>
            {profileImage ? (
              <img src={profileImage} alt="Profile" style={heroAvatar} />
            ) : (
              <div style={heroAvatarEmpty}>
                {displayName.slice(0, 1).toUpperCase()}
              </div>
            )}

            <div>
              <div style={pill}>Weekly adventure profile</div>
              <h1 style={heroTitle}>Welcome back, {displayName}</h1>
            </div>
          </div>

          <p style={heroText}>
            Your quests, maps, badges, photos, and friend challenges are waiting.
          </p>

          <div style={heroActions}>
            <button onClick={() => router.push("/quest")} style={primaryBtn}>
              Open quests
            </button>
            <button onClick={() => router.push("/map")} style={glassBtn}>
              Explore map
            </button>
          </div>
        </div>
      </section>

      <section style={statsGrid}>
        <StatCard label="Points" value={stats.points || 0} />
        <StatCard label="Rank" value={rank} />
        <StatCard label="Streak" value={stats.streak || 0} />
        <StatCard label="Badges" value={stats.badges?.length || 0} />
      </section>

      <section style={mainGrid}>
        <FeatureCard
          title="Quests"
          text={`${quests.length} personalised outdoor quests are ready based on your interests, time, activity level, and hobbies.`}
          action="View weekly quests"
          onClick={() => router.push("/quest")}
          image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
        />

        <FeatureCard
          title="Map"
          text="Find nearby beaches, parks, bushwalks, lookouts, and outdoor locations connected to your quests."
          action="Open map"
          onClick={() => router.push("/map")}
          image="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80"
        />

        <FeatureCard
          title="Friends"
          text="Invite friends, create a private circle, and compete on a weekly adventure leaderboard."
          action="Add friends"
          onClick={() => router.push("/friends")}
          image="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80"
        />

        <FeatureCard
          title="Badges"
          text="Unlock achievement badges for beaches, hikes, parks, streaks, photography, and exploration."
          action="View badges"
          onClick={() => router.push("/badges")}
          image="https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&w=1200&q=80"
        />

        <FeatureCard
          title="Gallery"
          text="Your completed quest photos become a visual adventure journal of your outdoor life."
          action="Open gallery"
          onClick={() => router.push("/gallery")}
          image="https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80"
        />
      </section>
    </main>
  );
}

function StatCard({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={statCard}>
      <div style={statLabel}>{label}</div>
      <div style={statValue}>{value}</div>
    </div>
  );
}

function FeatureCard({
  title,
  text,
  action,
  image,
  onClick,
}: {
  title: string;
  text: string;
  action: string;
  image: string;
  onClick: () => void;
}) {
  return (
    <article style={featureCard}>
      <div
        style={{
          ...featureImage,
          backgroundImage: `linear-gradient(rgba(8,15,12,0.12), rgba(8,15,12,0.5)), url('${image}')`,
        }}
      >
        <div style={featureTitle}>{title}</div>
      </div>

      <div style={featureBody}>
        <p style={featureText}>{text}</p>
        <button onClick={onClick} style={featureBtn}>
          {action}
        </button>
      </div>
    </article>
  );
}

const page: React.CSSProperties = {
  minHeight: "100vh",
  background:
    "radial-gradient(circle at top left, #f8fbf7 0%, #eef5f1 35%, #e5eee9 100%)",
  color: "#102016",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const topBar: React.CSSProperties = {
  height: 76,
  padding: "0 28px",
  background: "rgba(255,255,255,0.9)",
  backdropFilter: "blur(18px)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid rgba(16,32,22,0.08)",
  position: "sticky",
  top: 0,
  zIndex: 100,
};

const brandWrap: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 12,
};

const logoMark: React.CSSProperties = {
  width: 44,
  height: 44,
  borderRadius: 14,
  background: "linear-gradient(135deg, #1f7a3a, #69b578)",
  color: "white",
  display: "grid",
  placeItems: "center",
  fontWeight: 900,
  letterSpacing: -1,
};

const brandTitle: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 850,
};

const brandSub: React.CSSProperties = {
  fontSize: 13,
  color: "#66786d",
};

const topBtn: React.CSSProperties = {
  background: "#f5faf7",
  border: "1px solid #d8e5dd",
  color: "#163b24",
  borderRadius: 14,
  padding: "11px 15px",
  fontWeight: 750,
  cursor: "pointer",
};

const profileBtn: React.CSSProperties = {
  ...topBtn,
  display: "flex",
  alignItems: "center",
  gap: 8,
};

const logoutBtn: React.CSSProperties = {
  ...topBtn,
  color: "#b42318",
  background: "white",
};

const profileThumb: React.CSSProperties = {
  width: 26,
  height: 26,
  borderRadius: "50%",
  objectFit: "cover",
};

const profilePlaceholder: React.CSSProperties = {
  width: 26,
  height: 26,
  borderRadius: "50%",
  background: "#2e7d32",
  color: "white",
  display: "grid",
  placeItems: "center",
  fontSize: 13,
  fontWeight: 900,
};

const settingsMenu: React.CSSProperties = {
  position: "absolute",
  top: 54,
  right: 0,
  width: 210,
  background: "white",
  border: "1px solid #d8e5dd",
  borderRadius: 18,
  boxShadow: "0 24px 60px rgba(15,23,42,0.15)",
  overflow: "hidden",
  zIndex: 200,
};

const menuBtn: React.CSSProperties = {
  width: "100%",
  textAlign: "left",
  background: "white",
  border: "none",
  padding: "15px 16px",
  fontWeight: 700,
  color: "#102016",
  cursor: "pointer",
};

const hero: React.CSSProperties = {
  minHeight: 430,
  backgroundImage:
    "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1800&q=85')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const heroOverlay: React.CSSProperties = {
  minHeight: 430,
  padding: "64px 28px",
  background:
    "linear-gradient(90deg, rgba(6,18,12,0.7), rgba(6,18,12,0.34), rgba(6,18,12,0.05))",
  color: "white",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const profileHeroRow: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 18,
  flexWrap: "wrap",
};

const heroAvatar: React.CSSProperties = {
  width: 88,
  height: 88,
  borderRadius: "50%",
  objectFit: "cover",
  border: "3px solid rgba(255,255,255,0.75)",
  boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
};

const heroAvatarEmpty: React.CSSProperties = {
  width: 88,
  height: 88,
  borderRadius: "50%",
  background: "rgba(255,255,255,0.18)",
  border: "3px solid rgba(255,255,255,0.75)",
  color: "white",
  display: "grid",
  placeItems: "center",
  fontSize: 38,
  fontWeight: 900,
  boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
};

const pill: React.CSSProperties = {
  width: "fit-content",
  padding: "8px 14px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.16)",
  border: "1px solid rgba(255,255,255,0.24)",
  fontSize: 13,
  fontWeight: 750,
  marginBottom: 12,
};

const heroTitle: React.CSSProperties = {
  fontSize: "clamp(42px, 7vw, 76px)",
  lineHeight: 0.95,
  maxWidth: 760,
  margin: 0,
  letterSpacing: -2.5,
};

const heroText: React.CSSProperties = {
  fontSize: 18,
  lineHeight: 1.6,
  maxWidth: 560,
  color: "rgba(255,255,255,0.9)",
  marginTop: 18,
};

const heroActions: React.CSSProperties = {
  display: "flex",
  gap: 12,
  flexWrap: "wrap",
  marginTop: 24,
};

const primaryBtn: React.CSSProperties = {
  background: "#2e7d32",
  color: "white",
  border: "none",
  borderRadius: 16,
  padding: "14px 20px",
  fontWeight: 850,
  cursor: "pointer",
};

const glassBtn: React.CSSProperties = {
  background: "rgba(255,255,255,0.14)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.32)",
  borderRadius: 16,
  padding: "14px 20px",
  fontWeight: 850,
  cursor: "pointer",
  backdropFilter: "blur(12px)",
};

const statsGrid: React.CSSProperties = {
  maxWidth: 1160,
  margin: "-42px auto 26px",
  padding: "0 24px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
  gap: 16,
  position: "relative",
  zIndex: 5,
};

const statCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.92)",
  border: "1px solid rgba(16,32,22,0.08)",
  borderRadius: 24,
  padding: 22,
  boxShadow: "0 22px 60px rgba(15,23,42,0.09)",
  backdropFilter: "blur(18px)",
};

const statLabel: React.CSSProperties = {
  color: "#66786d",
  fontSize: 13,
  fontWeight: 750,
  textTransform: "uppercase",
  letterSpacing: 0.8,
};

const statValue: React.CSSProperties = {
  marginTop: 10,
  fontSize: 28,
  fontWeight: 900,
  letterSpacing: -0.8,
};

const mainGrid: React.CSSProperties = {
  maxWidth: 1160,
  margin: "0 auto",
  padding: "0 24px 60px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))",
  gap: 22,
};

const featureCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.94)",
  border: "1px solid rgba(16,32,22,0.08)",
  borderRadius: 30,
  overflow: "hidden",
  boxShadow: "0 24px 70px rgba(15,23,42,0.09)",
};

const featureImage: React.CSSProperties = {
  height: 210,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "flex-end",
  padding: 22,
};

const featureTitle: React.CSSProperties = {
  color: "white",
  fontSize: 31,
  fontWeight: 900,
  letterSpacing: -1.1,
};

const featureBody: React.CSSProperties = {
  padding: 22,
};

const featureText: React.CSSProperties = {
  margin: "0 0 18px 0",
  color: "#52655a",
  lineHeight: 1.55,
};

const featureBtn: React.CSSProperties = {
  background: "#102016",
  color: "white",
  border: "none",
  borderRadius: 15,
  padding: "13px 16px",
  fontWeight: 850,
  cursor: "pointer",
};