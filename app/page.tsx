"use client";

import { useState } from "react";
import { auth } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { useRouter } from "next/navigation";

export default function Home() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const router = useRouter();

  const getFriendlyError = (code: string) => {
    if (code.includes("invalid-email")) return "Please enter a valid email address.";
    if (code.includes("weak-password")) return "Password must be at least 6 characters.";
    if (code.includes("email-already-in-use")) return "This email already has an account. Try logging in.";
    if (code.includes("invalid-credential")) return "Incorrect email or password.";
    if (code.includes("wrong-password")) return "Incorrect password.";
    if (code.includes("user-not-found")) return "No account found with this email.";

    return "Something went wrong. Please try again.";
  };

  const handleAuth = async () => {
    setErrorMessage("");

    if (!email.trim()) {
      setErrorMessage("Please enter your email.");
      return;
    }

    if (!email.includes("@")) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        router.push("/dashboard");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        router.push("/onboarding");
      }
    } catch (err: any) {
      setErrorMessage(getFriendlyError(err.code || ""));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1501785888041-af3ef285b470')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "rgba(255,255,255,0.97)",
          padding: "40px",
          borderRadius: "18px",
          width: "360px",
          textAlign: "center",
          boxShadow: "0 18px 40px rgba(0,0,0,0.25)",
        }}
      >
        <div style={{ marginBottom: "22px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "14px",
              background: "#2e7d32",
              margin: "0 auto 16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontWeight: "bold",
              fontSize: "22px",
            }}
          >
            OQ
          </div>

          <h1
            style={{
              margin: "0 0 8px 0",
              color: "#1f2f24",
              fontSize: "34px",
              fontWeight: 700,
              lineHeight: 1.1,
            }}
          >
            Outside Quest
          </h1>

          <p style={{ margin: 0, color: "#4b5c52", fontSize: "15px" }}>
            Explore more. Live better.
          </p>
        </div>

        {errorMessage && (
          <div
            style={{
              background: "#fff4f2",
              color: "#b42318",
              border: "1px solid #ffd6d1",
              padding: "11px",
              borderRadius: "10px",
              fontSize: "14px",
              marginBottom: "14px",
              textAlign: "left",
            }}
          >
            {errorMessage}
          </div>
        )}

        <input
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={inputStyle}
        />

        <p
          style={{
            margin: "-8px 0 16px",
            color: "#6b7c72",
            fontSize: "12px",
            textAlign: "left",
          }}
        >
          Password must be at least 6 characters.
        </p>

        <button
          onClick={handleAuth}
          disabled={loading}
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "8px",
            border: "none",
            background: loading ? "#7dad80" : "#2e7d32",
            color: "white",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: loading ? "not-allowed" : "pointer",
            marginBottom: "16px",
          }}
        >
          {loading ? "Please wait..." : isLogin ? "Log In" : "Sign Up"}
        </button>

        <p style={{ fontSize: "14px", color: "#55675c", margin: 0 }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
          <span
            onClick={() => {
              setIsLogin(!isLogin);
              setErrorMessage("");
            }}
            style={{
              color: "#2e7d32",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            {isLogin ? "Sign Up" : "Log In"}
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  marginBottom: "12px",
  borderRadius: "8px",
  border: "1px solid #cfd8d3",
  fontSize: "15px",
  background: "white",
  color: "#1f2f24",
  boxSizing: "border-box",
};