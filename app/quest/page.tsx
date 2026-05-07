"use client";

export const dynamic = "force-dynamic";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import {
  addDoc,
  collection,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { auth, db, storage } from "../firebase";

type Quest = {
  title: string;
  points: number;
  difficulty: string;
  time: string;
  type: string;
  image: string;
  locationHint: string;
  description: string;
};

const allQuests: Quest[] = [
  {
    title: "Capture a sunset photo",
    points: 40,
    difficulty: "Easy",
    time: "20 mins",
    type: "Photography",
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    locationHint: "Beach, park, or lookout",
    description: "Find a peaceful outdoor spot and take a photo of the sunset.",
  },
  {
    title: "Take a 25 minute outdoor walk",
    points: 35,
    difficulty: "Easy",
    time: "25 mins",
    type: "Walking",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    locationHint: "Nearby walking path",
    description: "Go for a walk outside and notice three things around you.",
  },
  {
    title: "Sketch a natural landscape",
    points: 50,
    difficulty: "Medium",
    time: "30 mins",
    type: "Creative",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
    locationHint: "Park or quiet outdoor area",
    description: "Find a natural scene and sketch it in your own style.",
  },
  {
    title: "Explore a dog-friendly park",
    points: 45,
    difficulty: "Easy",
    time: "30 mins",
    type: "Adventure",
    image: "https://images.unsplash.com/photo-1517849845537-4d257902454a",
    locationHint: "Dog park nearby",
    description: "Visit a new dog-friendly park or walking area.",
  },
  {
    title: "Complete a scenic outdoor run",
    points: 60,
    difficulty: "Hard",
    time: "45 mins",
    type: "Fitness",
    image: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5",
    locationHint: "Trail, beach path, or park loop",
    description: "Go for an outdoor run somewhere with a good view.",
  },
  {
    title: "Watch the sunset outdoors",
    points: 25,
    difficulty: "Easy",
    time: "15 mins",
    type: "Mindfulness",
    image: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
    locationHint: "Quiet outdoor location",
    description: "Spend 15 minutes outside watching the sky change.",
  },
  {
    title: "Visit a new beach or water spot",
    points: 70,
    difficulty: "Medium",
    time: "1 hour",
    type: "Adventure",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    locationHint: "Beach, lake, river, or foreshore",
    description: "Explore a water location you have not visited recently.",
  },
  {
    title: "Do a phone-free outdoor break",
    points: 45,
    difficulty: "Medium",
    time: "30 mins",
    type: "Mindfulness",
    image: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429",
    locationHint: "Anywhere outdoors",
    description: "Put your phone away and spend time outside without scrolling.",
  },
  {
    title: "Find a new walking route",
    points: 40,
    difficulty: "Easy",
    time: "30 mins",
    type: "Walking",
    image: "https://images.unsplash.com/photo-1500534623283-312aade485b7",
    locationHint: "Local streets, park, or path",
    description: "Take a route you do not normally take and explore somewhere new.",
  },
  {
    title: "Take a nature detail photo",
    points: 35,
    difficulty: "Easy",
    time: "15 mins",
    type: "Photography",
    image: "https://images.unsplash.com/photo-1474511320723-9a56873867b5",
    locationHint: "Garden, park, beach, or trail",
    description: "Photograph one small detail in nature, like a leaf, shell, or flower.",
  },
];

export default function QuestPage() {
  const router = useRouter();
  const fileInputRefs = useRef<{ [key: string]: HTMLInputElement | null }>({});

  const [loading, setLoading] = useState(true);
  const [quests, setQuests] = useState<Quest[]>([]);
  const [visibleCount, setVisibleCount] = useState(7);
  const [completedQuests, setCompletedQuests] = useState<string[]>([]);
  const [points, setPoints] = useState(0);
  const [uploadingQuest, setUploadingQuest] = useState("");

  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.overflowX = "hidden";
    document.documentElement.style.overflowX = "hidden";
  }, []);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.replace("/");
        return;
      }

      const userSnap = await getDoc(doc(db, "users", user.uid));

      if (userSnap.exists()) {
        const data = userSnap.data();
        const profile = data.onboarding || {};
        const hobbies = profile.hobbies || [];
        const exercise = profile.exerciseStyles || [];
        const extras = profile.extraInfo || [];

        setCompletedQuests(data.completedQuests || []);
        setPoints(data.points || 0);

        const searchText = [...hobbies, ...exercise, ...extras]
          .join(" ")
          .toLowerCase();

        const matched = allQuests.filter((quest) =>
          searchText.includes(quest.type.toLowerCase())
        );

        const finalQuests = [
          ...matched,
          ...allQuests.filter((q) => !matched.includes(q)),
        ];

        setQuests(finalQuests);
      } else {
        setQuests(allQuests);
      }

      setLoading(false);
    });

    return () => unsub();
  }, [router]);

  const completeQuest = async (quest: Quest, file: File) => {
    const user = auth.currentUser;
    if (!user) return;

    if (completedQuests.includes(quest.title)) return;

    try {
      setUploadingQuest(quest.title);

      const imageRef = ref(
        storage,
        `users/${user.uid}/questProof/${Date.now()}-${file.name}`
      );

      await uploadBytes(imageRef, file);
      const photoUrl = await getDownloadURL(imageRef);

      const newCompleted = [...completedQuests, quest.title];
      const newPoints = points + quest.points;

      await setDoc(
        doc(db, "users", user.uid),
        {
          points: newPoints,
          completedQuests: newCompleted,
          stats: {
            streak: newCompleted.length,
          },
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      await addDoc(collection(db, "users", user.uid, "photos"), {
        url: photoUrl,
        questTitle: quest.title,
        questType: quest.type,
        points: quest.points,
        createdAt: serverTimestamp(),
      });

      setCompletedQuests(newCompleted);
      setPoints(newPoints);
    } catch (error) {
      alert("Could not upload proof. Please try again.");
    } finally {
      setUploadingQuest("");
    }
  };

  if (loading) return null;

  return (
    <main style={page}>
      <header style={topBar}>
        <button onClick={() => router.push("/dashboard")} style={backBtn}>
          Back
        </button>

        <div>
          <div style={headerTitle}>Weekly Quests</div>
          <div style={headerSub}>7 main quests, more when you want them.</div>
        </div>
      </header>

      <section style={hero}>
        <div style={heroShade}>
          <div style={pill}>Personalised this week</div>
          <h1 style={title}>Your next adventures are ready.</h1>
          <p style={subtitle}>
            Complete quests by uploading a photo as proof. Your points, badges,
            gallery, and progress will grow over time.
          </p>
        </div>
      </section>

      <section style={summaryCard}>
        <div>
          <div style={summaryLabel}>Current points</div>
          <div style={summaryValue}>{points}</div>
        </div>

        <div>
          <div style={summaryLabel}>Completed</div>
          <div style={summaryValue}>{completedQuests.length}</div>
        </div>
      </section>

      <section style={questList}>
        {quests.slice(0, visibleCount).map((quest) => {
          const completed = completedQuests.includes(quest.title);
          const uploading = uploadingQuest === quest.title;

          return (
            <article key={quest.title} style={questCard}>
              <div
                style={{
                  ...questImage,
                  backgroundImage: `linear-gradient(rgba(8,15,12,0.12), rgba(8,15,12,0.62)), url('${quest.image}')`,
                }}
              >
                <div style={questType}>{quest.type}</div>
                <h2 style={questTitle}>{quest.title}</h2>
              </div>

              <div style={questBody}>
                <p style={questDescription}>{quest.description}</p>

                <div style={metaGrid}>
                  <MiniStat label="Points" value={`+${quest.points}`} />
                  <MiniStat label="Time" value={quest.time} />
                  <MiniStat label="Level" value={quest.difficulty} />
                </div>

                <div style={locationText}>Best location: {quest.locationHint}</div>

                <button
                  onClick={() => fileInputRefs.current[quest.title]?.click()}
                  disabled={completed || uploading}
                  style={{
                    ...uploadBtn,
                    opacity: completed ? 0.65 : 1,
                  }}
                >
                  {completed
                    ? "Completed"
                    : uploading
                      ? "Uploading..."
                      : "Take photo or upload proof"}
                </button>

                <input
                  type="file"
                  accept="image/*"
                  capture="environment"
                  ref={(el) => {
                    fileInputRefs.current[quest.title] = el;
                  }}
                  style={{ display: "none" }}
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) completeQuest(quest, file);
                  }}
                />
              </div>
            </article>
          );
        })}

        {visibleCount < quests.length && (
          <button
            onClick={() => setVisibleCount((count) => count + 10)}
            style={showMoreBtn}
          >
            Show more quests
          </button>
        )}
      </section>
    </main>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div style={miniStat}>
      <div style={miniLabel}>{label}</div>
      <div style={miniValue}>{value}</div>
    </div>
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
  position: "sticky",
  top: 0,
  zIndex: 100,
  background: "rgba(255,255,255,0.96)",
  backdropFilter: "blur(16px)",
  borderBottom: "1px solid rgba(16,32,22,0.08)",
  padding: "14px 16px",
  display: "flex",
  alignItems: "center",
  gap: 14,
  boxSizing: "border-box",
};

const backBtn: React.CSSProperties = {
  border: "1px solid #d8e5dd",
  background: "#f5faf7",
  color: "#163b24",
  borderRadius: 14,
  padding: "10px 13px",
  fontWeight: 850,
  cursor: "pointer",
};

const headerTitle: React.CSSProperties = {
  fontSize: 18,
  fontWeight: 950,
};

const headerSub: React.CSSProperties = {
  fontSize: 12,
  color: "#66786d",
  marginTop: 3,
};

const hero: React.CSSProperties = {
  backgroundImage:
    "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const heroShade: React.CSSProperties = {
  minHeight: 360,
  padding: "42px 20px 86px",
  boxSizing: "border-box",
  background:
    "linear-gradient(180deg, rgba(6,18,12,0.55), rgba(6,18,12,0.32), rgba(6,18,12,0.72))",
  color: "white",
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

const title: React.CSSProperties = {
  margin: "18px 0 14px",
  fontSize: 44,
  lineHeight: 0.96,
  fontWeight: 950,
  letterSpacing: -2,
};

const subtitle: React.CSSProperties = {
  margin: 0,
  fontSize: 16,
  lineHeight: 1.55,
  color: "rgba(255,255,255,0.92)",
};

const summaryCard: React.CSSProperties = {
  margin: "-48px 16px 20px",
  background: "rgba(255,255,255,0.96)",
  border: "1px solid rgba(16,32,22,0.08)",
  borderRadius: 24,
  padding: 20,
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: 12,
  boxShadow: "0 18px 45px rgba(15,23,42,0.08)",
  position: "relative",
  zIndex: 10,
};

const summaryLabel: React.CSSProperties = {
  color: "#66786d",
  fontSize: 11,
  fontWeight: 900,
  textTransform: "uppercase",
  letterSpacing: 1.3,
};

const summaryValue: React.CSSProperties = {
  marginTop: 8,
  fontSize: 30,
  fontWeight: 950,
};

const questList: React.CSSProperties = {
  padding: "0 16px 70px",
  display: "grid",
  gap: 18,
  boxSizing: "border-box",
};

const questCard: React.CSSProperties = {
  width: "100%",
  background: "white",
  borderRadius: 28,
  overflow: "hidden",
  boxShadow: "0 22px 55px rgba(15,23,42,0.08)",
  border: "1px solid rgba(16,32,22,0.08)",
};

const questImage: React.CSSProperties = {
  height: 220,
  backgroundSize: "cover",
  backgroundPosition: "center",
  padding: 20,
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  boxSizing: "border-box",
};

const questType: React.CSSProperties = {
  width: "fit-content",
  padding: "8px 12px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.16)",
  color: "white",
  border: "1px solid rgba(255,255,255,0.25)",
  fontSize: 12,
  fontWeight: 850,
};

const questTitle: React.CSSProperties = {
  margin: 0,
  color: "white",
  fontSize: 31,
  lineHeight: 1,
  fontWeight: 950,
  letterSpacing: -1,
};

const questBody: React.CSSProperties = {
  padding: 20,
};

const questDescription: React.CSSProperties = {
  margin: "0 0 16px",
  color: "#52655a",
  lineHeight: 1.5,
  fontSize: 15,
};

const metaGrid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "1fr 1fr 1fr",
  gap: 8,
  marginBottom: 14,
};

const miniStat: React.CSSProperties = {
  background: "#f5faf7",
  border: "1px solid #d8e5dd",
  borderRadius: 16,
  padding: 12,
};

const miniLabel: React.CSSProperties = {
  fontSize: 10,
  color: "#66786d",
  textTransform: "uppercase",
  fontWeight: 900,
  letterSpacing: 0.9,
};

const miniValue: React.CSSProperties = {
  marginTop: 5,
  fontSize: 14,
  fontWeight: 900,
};

const locationText: React.CSSProperties = {
  color: "#66786d",
  fontSize: 14,
  marginBottom: 16,
};

const uploadBtn: React.CSSProperties = {
  width: "100%",
  border: "none",
  background: "#2e7d32",
  color: "white",
  padding: "15px 16px",
  borderRadius: 16,
  fontWeight: 900,
  cursor: "pointer",
  fontSize: 15,
};

const showMoreBtn: React.CSSProperties = {
  width: "100%",
  border: "none",
  background: "#102016",
  color: "white",
  padding: "16px",
  borderRadius: 18,
  fontWeight: 900,
  cursor: "pointer",
  fontSize: 15,
};