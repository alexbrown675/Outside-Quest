"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { auth, db } from "../firebase";

export default function Gallery() {
  const router = useRouter();
  const [photos, setPhotos] = useState<string[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPhotos = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          setPhotos([]);
          setLoading(false);
          return;
        }

        const photosQuery = query(
          collection(db, "users", user.uid, "photos"),
          orderBy("createdAt", "desc")
        );

        const snapshot = await getDocs(photosQuery);
        const urls = snapshot.docs
          .map((doc) => doc.data()?.url)
          .filter((url): url is string => typeof url === "string" && url.length > 0);

        setPhotos(urls);
      } catch (error) {
        console.error("Failed to load gallery photos:", error);
        setPhotos([]);
      } finally {
        setLoading(false);
      }
    };

    loadPhotos();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "Georgia, serif",
        backgroundColor: "#e9dfcf",
        backgroundImage:
          "linear-gradient(rgba(17, 24, 20, 0.55), rgba(17, 24, 20, 0.45)), url('https://images.unsplash.com/photo-1501554728187-ce583db33af7?auto=format&fit=crop&w=1600&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(180deg, rgba(245, 238, 224, 0.08) 0%, rgba(245, 238, 224, 0.18) 100%)",
          padding: "30px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 20,
            marginBottom: 34,
            background: "rgba(255, 250, 242, 0.14)",
            border: "1px solid rgba(255,255,255,0.14)",
            backdropFilter: "blur(8px)",
            borderRadius: 24,
            padding: "24px 26px",
          }}
        >
          <div>
            <h1
              style={{
                margin: 0,
                fontSize: 38,
                color: "#fffaf2",
                textShadow: "0 2px 14px rgba(0,0,0,0.28)",
              }}
            >
              Adventure Journal
            </h1>
            <p
              style={{
                color: "rgba(255,250,242,0.88)",
                fontSize: 18,
                marginTop: 10,
                marginBottom: 0,
                maxWidth: 560,
                textShadow: "0 2px 10px rgba(0,0,0,0.22)",
              }}
            >
              Your memories, quest proof, and outdoor moments collected in one place.
            </p>
          </div>

          <button
            onClick={() => router.push("/dashboard")}
            style={{
              background: "rgba(255,255,255,0.92)",
              color: "#1f2937",
              border: "none",
              padding: "12px 18px",
              borderRadius: 14,
              fontWeight: 700,
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(0,0,0,0.12)",
            }}
          >
            Back
          </button>
        </div>

        {loading ? (
          <div
            style={{
              textAlign: "center",
              marginTop: 100,
              background: "rgba(255, 250, 242, 0.9)",
              maxWidth: 620,
              marginInline: "auto",
              padding: "36px 28px",
              borderRadius: 24,
              boxShadow: "0 18px 40px rgba(0,0,0,0.16)",
              color: "#5d4a3a",
              fontSize: 18,
            }}
          >
            Loading your adventures...
          </div>
        ) : photos.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              marginTop: 100,
              background: "rgba(255, 250, 242, 0.9)",
              maxWidth: 620,
              marginInline: "auto",
              padding: "36px 28px",
              borderRadius: 24,
              boxShadow: "0 18px 40px rgba(0,0,0,0.16)",
            }}
          >
            <h2 style={{ marginTop: 0, color: "#2f241b", fontSize: 30 }}>
              No adventures yet
            </h2>
            <p style={{ color: "#5d4a3a", fontSize: 18, marginBottom: 0 }}>
              Complete a quest and upload proof to start building your journal.
            </p>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
              gap: 30,
              alignItems: "start",
            }}
          >
            {photos.map((photo, i) => {
              const rotation = i % 3 === 0 ? -3 : i % 3 === 1 ? 2 : -1;

              return (
                <div
                  key={i}
                  onClick={() => setSelected(photo)}
                  style={{
                    background: "#fffaf2",
                    padding: "12px 12px 18px",
                    borderRadius: 6,
                    border: "1px solid #e6d8c5",
                    boxShadow: "0 14px 28px rgba(0,0,0,0.22)",
                    transform: `rotate(${rotation}deg)`,
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      background: "#f0e7da",
                      padding: 10,
                      boxShadow: "inset 0 0 10px rgba(0,0,0,0.08)",
                    }}
                  >
                    <img
                      src={photo}
                      alt={`Adventure ${i + 1}`}
                      style={{
                        width: "100%",
                        height: 220,
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  </div>

                  <div
                    style={{
                      marginTop: 10,
                      textAlign: "center",
                      fontStyle: "italic",
                      color: "#5a4738",
                      fontSize: 20,
                    }}
                  >
                    Adventure #{i + 1}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {selected && (
          <div
            onClick={() => setSelected(null)}
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(0,0,0,0.82)",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: 24,
              zIndex: 100,
            }}
          >
            <img
              src={selected}
              alt="Selected adventure"
              style={{
                maxWidth: "90%",
                maxHeight: "90%",
                borderRadius: 16,
                boxShadow: "0 20px 50px rgba(0,0,0,0.4)",
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
}