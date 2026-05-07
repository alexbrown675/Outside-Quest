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
  const [menuOpen, setMenuOpen] = useState(false);
  const [quests, setQuests] = useState<Quest[]>([]);

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";
  }, []);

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
        setDisplayName(firebaseUser.email?.split("@")[0] || "Explorer");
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
        <div style={brandRow}>
          <div style={logoMark}>OQ</div>

          <div>
            <div style={brandTitle}>Outside Quest</div>
            <div style={brandSub}>Explore more. Live better.</div>
          </div>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} style={menuBtn}>
          Menu
        </button>

        {menuOpen && (
          <div style={menuPanel}>
            <button onClick={() => router.push("/profile")} style={menuItem}>
              Profile
            </button>
            <button onClick={() => router.push("/settings")} style={menuItem}>
              Settings
            </button>
            <button onClick={() => router.push("/onboarding")} style={menuItem}>
              Edit preferences
            </button>
            <button onClick={logout} style={{ ...menuItem, color: "#b42318" }}>
              Logout
            </button>
          </div>
        )}
      </header>

      <section style={hero}>
        <div style={heroShade}>
          <div style={avatarWrap}>
            {profileImage ? (
              <img src={profileImage} alt="Profile" style={avatar} />
            ) : (
              <div style={avatarEmpty}>
                {displayName.slice(0, 1).toUpperCase()}
              </div>
            )}
          </div>

          <div style={pill}>Weekly adventure profile</div>

          <h1 style={heroTitle}>Welcome back, {displayName}</h1>

          <p style={heroText}>
            Your quests, maps, badges, photos, and friend challenges are ready.
          </p>

          <div style={actionGrid}>
            <button onClick={() => router.push("/quest")} style={primaryBtn}>
              Open quests
            </button>

            <button onClick={() => router.push("/map")} style={secondaryBtn}>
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

      <section style={section}>
        <h2 style={sectionTitle}>Your adventure hub</h2>

        <FeatureCard
          title="Quests"
          text={`${quests.length} personalised quests are ready based on your hobbies, activity level, time, and preferences.`}
          action="View weekly quests"
          onClick={() => router.push("/quest")}
          image="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
        />

        <FeatureCard
          title="Map"
          text="Find nearby beaches, parks, bushwalks, lookouts, and outdoor places connected to your quests."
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
          backgroundImage: `linear-gradient(rgba(8,15,12,0.08), rgba(8,15,12,0.55)), url('${image}')`,
        }}
      >
        <h3 style={featureTitle}>{title}</h3>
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
  width: "100%",
  maxWidth: "100vw",
  minHeight: "100vh",
  overflowX: "hidden",
  background: "#eef5f1",
  color: "#102016",
  fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const topBar: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "14px 16px",
  background: "rgba(255,255,255,0.96)",
  backdropFilter: "blur(16px)",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  position: "sticky",
  top: 0,
  zIndex: 100,
  borderBottom: "1px solid rgba(16,32,22,0.08)",
};

const brandRow: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  minWidth: 0,
};

const logoMark: React.CSSProperties = {
  width: 42,
  height: 42,
  borderRadius: 14,
  background: "linear-gradient(135deg, #1f7a3a, #69b578)",
  color: "white",
  display: "grid",
  placeItems: "center",
  fontWeight: 900,
  flexShrink: 0,
};

const brandTitle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 900,
  lineHeight: 1,
};

const brandSub: React.CSSProperties = {
  fontSize: 12,
  color: "#66786d",
  marginTop: 4,
};

const menuBtn: React.CSSProperties = {
  border: "1px solid #d8e5dd",
  background: "#f5faf7",
  color: "#163b24",
  borderRadius: 14,
  padding: "10px 13px",
  fontWeight: 850,
  cursor: "pointer",
};

const menuPanel: React.CSSProperties = {
  position: "absolute",
  top: 68,
  left: 16,
  right: 16,
  background: "white",
  borderRadius: 22,
  padding: 12,
  boxShadow: "0 24px 70px rgba(15,23,42,0.18)",
  border: "1px solid #d8e5dd",
  zIndex: 300,
};

const menuItem: React.CSSProperties = {
  width: "100%",
  padding: "15px 14px",
  border: "none",
  background: "white",
  textAlign: "left",
  fontWeight: 850,
  color: "#102016",
  fontSize: 16,
  borderRadius: 14,
  cursor: "pointer",
};

const hero: React.CSSProperties = {
  width: "100%",
  backgroundImage:
    "url('https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const heroShade: React.CSSProperties = {
  minHeight: 520,
  boxSizing: "border-box",
  padding: "34px 20px 84px",
  background:
    "linear-gradient(180deg, rgba(6,18,12,0.58), rgba(6,18,12,0.32), rgba(6,18,12,0.72))",
  color: "white",
};

const avatarWrap: React.CSSProperties = {
  marginBottom: 18,
};

const avatar: React.CSSProperties = {
  width: 84,
  height: 84,
  borderRadius: "50%",
  objectFit: "cover",
  border: "3px solid rgba(255,255,255,0.8)",
  boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
};

const avatarEmpty: React.CSSProperties = {
  width: 84,
  height: 84,
  borderRadius: "50%",
  display: "grid",
  placeItems: "center",
  border: "3px solid rgba(255,255,255,0.8)",
  background: "rgba(255,255,255,0.15)",
  fontSize: 34,
  fontWeight: 900,
};

const pill: React.CSSProperties = {
  width: "fit-content",
  padding: "9px 14px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.14)",
  border: "1px solid rgba(255,255,255,0.28)",
  fontSize: 13,
  fontWeight: 850,
  backdropFilter: "blur(10px)",
};

const heroTitle: React.CSSProperties = {
  margin: "18px 0 14px",
  fontSize: 48,
  lineHeight: 0.96,
  fontWeight: 950,
  letterSpacing: -2,
};

const heroText: React.CSSProperties = {
  margin: 0,
  fontSize: 17,
  lineHeight: 1.55,
  color: "rgba(255,255,255,0.92)",
};

const actionGrid: React.CSSProperties = {
  marginTop: 24,
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 12,
};

const primaryBtn: React.CSSProperties = {
  border: "none",
  background: "#2e7d32",
  color: "white",
  padding: "15px 14px",
  borderRadius: 18,
  fontWeight: 900,
  fontSize: 15,
  cursor: "pointer",
};

const secondaryBtn: React.CSSProperties = {
  border: "1px solid rgba(255,255,255,0.4)",
  background: "rgba(255,255,255,0.14)",
  color: "white",
  padding: "15px 14px",
  borderRadius: 18,
  fontWeight: 900,
  fontSize: 15,
  cursor: "pointer",
  backdropFilter: "blur(10px)",
};

const statsGrid: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  marginTop: -48,
  padding: "0 16px",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 12,
  position: "relative",
  zIndex: 10,
};

const statCard: React.CSSProperties = {
  background: "rgba(255,255,255,0.96)",
  border: "1px solid rgba(16,32,22,0.08)",
  borderRadius: 22,
  padding: 18,
  minHeight: 118,
  boxShadow: "0 18px 45px rgba(15,23,42,0.08)",
};

const statLabel: React.CSSProperties = {
  color: "#66786d",
  fontSize: 11,
  fontWeight: 900,
  textTransform: "uppercase",
  letterSpacing: 1.4,
};

const statValue: React.CSSProperties = {
  marginTop: 14,
  fontSize: 28,
  fontWeight: 950,
  letterSpacing: -0.8,
};

const section: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  padding: "30px 16px 70px",
  display: "grid",
  gap: 18,
};

const sectionTitle: React.CSSProperties = {
  margin: "0 0 2px",
  fontSize: 28,
  letterSpacing: -0.8,
};

const featureCard: React.CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  background: "white",
  borderRadius: 28,
  overflow: "hidden",
  boxShadow: "0 22px 55px rgba(15,23,42,0.08)",
  border: "1px solid rgba(16,32,22,0.08)",
};

const featureImage: React.CSSProperties = {
  height: 190,
  backgroundSize: "cover",
  backgroundPosition: "center",
  display: "flex",
  alignItems: "flex-end",
  padding: 20,
  boxSizing: "border-box",
};

const featureTitle: React.CSSProperties = {
  margin: 0,
  color: "white",
  fontSize: 32,
  fontWeight: 950,
  letterSpacing: -1,
};

const featureBody: React.CSSProperties = {
  padding: 20,
};

const featureText: React.CSSProperties = {
  margin: "0 0 16px",
  color: "#52655a",
  lineHeight: 1.5,
  fontSize: 15,
};

const featureBtn: React.CSSProperties = {
  width: "100%",
  border: "none",
  background: "#102016",
  color: "white",
  padding: "14px 16px",
  borderRadius: 16,
  fontWeight: 900,
  cursor: "pointer",
  fontSize: 15,
};