"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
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

const allQuests: Quest[] = [
  {
    title: "Capture a sunset photo",
    points: "40",
    difficulty: "Easy",
    time: "20 mins",
    type: "Photography",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    locationHint: "Beach or lookout",
  },

  {
    title: "Complete a scenic outdoor run",
    points: "60",
    difficulty: "Hard",
    time: "45 mins",
    type: "Fitness",
    image:
      "https://images.unsplash.com/photo-1552674605-db6ffd4facb5",
    locationHint: "Trail or beach path",
  },

  {
    title: "Sketch a natural landscape",
    points: "50",
    difficulty: "Medium",
    time: "30 mins",
    type: "Creative",
    image:
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
    locationHint: "Park or quiet outdoor area",
  },

  {
    title: "Take a 25 minute outdoor walk",
    points: "35",
    difficulty: "Easy",
    time: "25 mins",
    type: "Walking",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    locationHint: "Nearby walking track",
  },

  {
    title: "Visit a beach you've never explored",
    points: "80",
    difficulty: "Medium",
    time: "1 hour",
    type: "Adventure",
    image:
      "https://images.unsplash.com/photo-1493558103817-58b2924bce98",
    locationHint: "Nearby coastline",
  },

  {
    title: "Go on a sunrise walk",
    points: "45",
    difficulty: "Easy",
    time: "30 mins",
    type: "Mindfulness",
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9",
    locationHint: "Quiet local area",
  },

  {
    title: "Explore a new dog-friendly park",
    points: "45",
    difficulty: "Easy",
    time: "30 mins",
    type: "Adventure",
    image:
      "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    locationHint: "Dog park nearby",
  },

  {
    title: "Find and photograph wildlife",
    points: "55",
    difficulty: "Medium",
    time: "40 mins",
    type: "Nature",
    image:
      "https://images.unsplash.com/photo-1474511320723-9a56873867b5",
    locationHint: "Nature reserve",
  },

  {
    title: "Do a phone-free outdoor hour",
    points: "50",
    difficulty: "Medium",
    time: "1 hour",
    type: "Mindfulness",
    image:
      "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    locationHint: "Anywhere outdoors",
  },

  {
    title: "Watch the sunset outdoors",
    points: "25",
    difficulty: "Easy",
    time: "15 mins",
    type: "Mindfulness",
    image:
      "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
    locationHint: "Quiet outdoor location",
  },
];

export default function QuestsPage() {
  const router = useRouter();

  const [quests, setQuests] = useState<Quest[]>([]);
  const [visibleCount, setVisibleCount] = useState(7);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/");
        return;
      }

      const userSnap = await getDoc(doc(db, "users", user.uid));

      if (userSnap.exists()) {
        const data = userSnap.data();

        const profile = data.onboarding || {};

        const hobbies = profile.hobbies || [];
        const exercise = profile.exerciseStyles || [];
        const extras = profile.extraInfo || [];

        const personalized = allQuests.filter((quest) => {
          const combined = [
            ...hobbies,
            ...exercise,
            ...extras,
          ]
            .join(" ")
            .toLowerCase();

          return (
            combined.includes(quest.type?.toLowerCase() || "") ||
            Math.random() > 0.5
          );
        });

        setQuests(personalized);
      } else {
        setQuests(allQuests);
      }
    });

    return () => unsub();
  }, [router]);

  return (
    <main style={page}>
      <div style={hero}>
        <button
          onClick={() => router.push("/dashboard")}
          style={backBtn}
        >
          Back Home
        </button>

        <h1 style={title}>Weekly Quests</h1>

        <p style={subtitle}>
          Outdoor adventures personalised for your lifestyle.
        </p>
      </div>

      <div style={grid}>
        {quests.slice(0, visibleCount).map((quest, i) => (
          <div key={i} style={card}>
            <div
              style={{
                ...image,
                backgroundImage: `linear-gradient(rgba(0,0,0,0.25), rgba(0,0,0,0.45)), url('${quest.image}')`,
              }}
            >
              <div style={questType}>{quest.type}</div>

              <div>
                <h2 style={questTitle}>{quest.title}</h2>

                <div style={meta}>
                  {quest.difficulty} • {quest.time} • +{quest.points} pts
                </div>
              </div>
            </div>

            <div style={body}>
              <div style={hint}>
                Best location: {quest.locationHint}
              </div>

              <button style={uploadBtn}>
                Upload proof
              </button>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < quests.length && (
        <div style={{ textAlign: "center", paddingBottom: 80 }}>
          <button
            onClick={() => setVisibleCount((v) => v + 5)}
            style={showMoreBtn}
          >
            Show More Quests
          </button>
        </div>
      )}
    </main>
  );
}

const page: React.CSSProperties = {
  minHeight: "100vh",
  background:
    "linear-gradient(to bottom, #eef5f1 0%, #f7fbf8 100%)",
  fontFamily:
    '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
};

const hero: React.CSSProperties = {
  height: 320,
  backgroundImage:
    "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url('https://images.unsplash.com/photo-1506744038136-46273834b3fb')",
  backgroundSize: "cover",
  backgroundPosition: "center",
  padding: 32,
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  color: "white",
};

const backBtn: React.CSSProperties = {
  width: "fit-content",
  marginBottom: 20,
  padding: "12px 16px",
  borderRadius: 14,
  border: "none",
  background: "rgba(255,255,255,0.16)",
  color: "white",
  cursor: "pointer",
  fontWeight: 700,
  backdropFilter: "blur(10px)",
};

const title: React.CSSProperties = {
  fontSize: 64,
  fontWeight: 900,
  margin: 0,
  letterSpacing: -2,
};

const subtitle: React.CSSProperties = {
  fontSize: 18,
  opacity: 0.9,
  marginTop: 14,
};

const grid: React.CSSProperties = {
  maxWidth: 1200,
  margin: "0 auto",
  padding: "40px 24px",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 24,
};

const card: React.CSSProperties = {
  background: "white",
  borderRadius: 28,
  overflow: "hidden",
  boxShadow: "0 20px 60px rgba(0,0,0,0.08)",
};

const image: React.CSSProperties = {
  height: 250,
  backgroundSize: "cover",
  backgroundPosition: "center",
  padding: 22,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
};

const questType: React.CSSProperties = {
  width: "fit-content",
  padding: "8px 12px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.16)",
  color: "white",
  backdropFilter: "blur(12px)",
  fontSize: 13,
  fontWeight: 700,
};

const questTitle: React.CSSProperties = {
  color: "white",
  fontSize: 34,
  lineHeight: 1,
  margin: 0,
  fontWeight: 900,
};

const meta: React.CSSProperties = {
  color: "rgba(255,255,255,0.88)",
  marginTop: 12,
  fontWeight: 600,
};

const body: React.CSSProperties = {
  padding: 22,
};

const hint: React.CSSProperties = {
  color: "#52655a",
  lineHeight: 1.5,
  marginBottom: 20,
};

const uploadBtn: React.CSSProperties = {
  width: "100%",
  padding: "15px",
  borderRadius: 16,
  border: "none",
  background: "#1f7a3a",
  color: "white",
  fontWeight: 800,
  cursor: "pointer",
  fontSize: 15,
};

const showMoreBtn: React.CSSProperties = {
  padding: "16px 22px",
  borderRadius: 16,
  border: "none",
  background: "#102016",
  color: "white",
  fontWeight: 800,
  cursor: "pointer",
  fontSize: 15,
};