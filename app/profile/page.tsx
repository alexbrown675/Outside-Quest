"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { auth, db, storage } from "../firebase";

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [username, setUsername] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/");
        return;
      }

      const snap = await getDoc(doc(db, "users", user.uid));

      if (snap.exists()) {
        const data = snap.data();
        setUsername(data.username || "");
        setProfileImage(data.profileImage || "");
      }

      setLoading(false);
    });

    return () => unsub();
  }, [router]);

  const uploadProfileImage = async (file: File) => {
    const user = auth.currentUser;
    if (!user) return;

    const imageRef = ref(
      storage,
      `users/${user.uid}/profile/profile-picture-${Date.now()}`
    );

    await uploadBytes(imageRef, file);
    const url = await getDownloadURL(imageRef);

    setProfileImage(url);
  };

  const saveProfile = async () => {
    const user = auth.currentUser;
    if (!user) return;

    if (!username.trim()) {
      alert("Please enter a username.");
      return;
    }

    setSaving(true);

    await setDoc(
      doc(db, "users", user.uid),
      {
        username: username.trim(),
        profileImage,
        updatedAt: serverTimestamp(),
      },
      { merge: true }
    );

    setSaving(false);
    router.push("/dashboard");
  };

  if (loading) return null;

  return (
    <main style={page}>
      <button onClick={() => router.push("/dashboard")} style={backBtn}>
        Back home
      </button>

      <section style={card}>
        <h1 style={title}>Your profile</h1>

        <p style={subtitle}>
          Add a username and profile picture for your Outside Quest account.
        </p>

        <div style={avatarWrap}>
          {profileImage ? (
            <img src={profileImage} alt="Profile" style={avatar} />
          ) : (
            <div style={emptyAvatar}>OQ</div>
          )}
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          style={uploadBtn}
        >
          Take photo or upload
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={(e) => {
            const file = e.target.files?.[0];
            if (file) uploadProfileImage(file);
          }}
          style={{ display: "none" }}
        />

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={input}
        />

        <button onClick={saveProfile} style={saveBtn}>
          {saving ? "Saving..." : "Save profile"}
        </button>
      </section>
    </main>
  );
}

const page: React.CSSProperties = {
  minHeight: "100vh",
  background: "#eef5f1",
  padding: 24,
  color: "#102016",
};

const backBtn: React.CSSProperties = {
  background: "white",
  border: "1px solid #d8e5dd",
  borderRadius: 14,
  padding: "12px 16px",
  fontWeight: 800,
  cursor: "pointer",
};

const card: React.CSSProperties = {
  maxWidth: 520,
  margin: "40px auto",
  background: "white",
  borderRadius: 32,
  padding: 32,
  boxShadow: "0 24px 70px rgba(15,23,42,0.1)",
};

const title: React.CSSProperties = {
  fontSize: 42,
  margin: 0,
};

const subtitle: React.CSSProperties = {
  color: "#66786d",
  lineHeight: 1.5,
};

const avatarWrap: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  margin: "28px 0 18px",
};

const avatar: React.CSSProperties = {
  width: 130,
  height: 130,
  borderRadius: "50%",
  objectFit: "cover",
};

const emptyAvatar: React.CSSProperties = {
  width: 130,
  height: 130,
  borderRadius: "50%",
  background: "#2e7d32",
  color: "white",
  display: "grid",
  placeItems: "center",
  fontSize: 32,
  fontWeight: 900,
};

const uploadBtn: React.CSSProperties = {
  width: "100%",
  padding: 15,
  borderRadius: 16,
  border: "1px solid #d8e5dd",
  background: "#f5faf7",
  color: "#163b24",
  fontWeight: 900,
  cursor: "pointer",
  marginBottom: 18,
};

const input: React.CSSProperties = {
  width: "100%",
  padding: 15,
  borderRadius: 16,
  border: "1px solid #d8e5dd",
  fontSize: 16,
  marginBottom: 18,
};

const saveBtn: React.CSSProperties = {
  width: "100%",
  padding: 16,
  borderRadius: 16,
  border: "none",
  background: "#102016",
  color: "white",
  fontWeight: 900,
  cursor: "pointer",
};