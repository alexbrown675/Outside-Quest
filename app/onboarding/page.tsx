"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { auth, db } from "../firebase";

const hobbyOptions = [
  "Photography",
  "Videography",
  "Content creation",
  "Filmmaking",
  "Drone photography",
  "Nature photography",
  "Wildlife photography",
  "Art",
  "Sketching",
  "Painting",
  "Watercolour painting",
  "Drawing",
  "Digital art",
  "Journaling",
  "Writing",
  "Reading",
  "Reading outdoors",
  "Music",
  "Playing guitar",
  "Playing piano",
  "Singing",
  "Bird watching",
  "Wildlife spotting",
  "Stargazing",
  "Gardening",
  "Cooking outdoors",
  "Picnics",
  "Travel",
  "Road trips",
  "Exploring cafes",
  "Beach trips",
  "Camping",
  "Hiking",
  "Fishing",
  "Surfing",
  "Swimming",
  "Snorkelling",
  "Kayaking",
  "Canoeing",
  "Paddleboarding",
  "Boating",
  "Sailing",
  "Cycling",
  "Mountain biking",
  "Running",
  "Walking",
  "Dog walking",
  "Fitness",
  "Yoga",
  "Pilates",
  "Meditation",
  "Mindfulness",
  "Geocaching",
  "Rock climbing",
  "Bouldering",
  "Skateboarding",
  "Roller skating",
  "Tennis",
  "Pickleball",
  "Basketball",
  "Soccer",
  "Football",
  "Cricket",
  "Golf",
  "Lawn bowls",
  "Rowing",
  "Netball",
  "Volleyball",
  "Badminton",
  "Table tennis",
  "Rugby",
  "Baseball",
  "Softball",
  "Athletics",
  "Orienteering",
];

const exerciseOptions = [
  "Walking",
  "Fast walking",
  "Dog walks",
  "Beach walks",
  "Bushwalks",
  "Trail walks",
  "City walks",
  "Running",
  "Trail running",
  "Sprint training",
  "Cycling",
  "Mountain biking",
  "Road cycling",
  "Gym workouts",
  "Home workouts",
  "Bodyweight workouts",
  "Strength training",
  "Weight training",
  "Calisthenics",
  "HIIT",
  "Yoga",
  "Pilates",
  "Stretching",
  "Mobility training",
  "Swimming",
  "Ocean swimming",
  "Surfing",
  "Paddleboarding",
  "Kayaking",
  "Canoeing",
  "Rowing",
  "Tennis",
  "Pickleball",
  "Badminton",
  "Squash",
  "Table tennis",
  "Basketball",
  "Netball",
  "Soccer",
  "Football",
  "Rugby",
  "Cricket",
  "Baseball",
  "Softball",
  "Volleyball",
  "Beach volleyball",
  "Golf",
  "Lawn bowls",
  "Skateboarding",
  "Roller skating",
  "Ice skating",
  "Boxing",
  "Kickboxing",
  "Martial arts",
  "Dancing",
  "Rock climbing",
  "Bouldering",
  "Hiking",
  "Stairs",
  "Casual movement",
  "Low-impact exercise",
  "Recovery walks",
];

const extraOptions = [
  "I have a dog",
  "I have a bike",
  "I have a car",
  "I have a camera",
  "I have a drone",
  "I have hiking shoes",
  "I have camping gear",
  "I have a surfboard",
  "I have a kayak",
  "I have a paddleboard",
  "I have access to a beach",
  "I live near parks",
  "I live near bushwalks",
  "I live near the city",
  "I live near mountains",
  "I live near water",
  "I prefer quiet places",
  "I prefer busy public places",
  "I prefer safe public areas",
  "I like sunrise quests",
  "I like sunset quests",
  "I like short quests",
  "I like longer adventures",
  "I like relaxing quests",
  "I like challenging quests",
  "I want low-pressure quests",
  "I want fitness-focused quests",
  "I want creative quests",
  "I want social quests",
  "I want solo quests",
  "I want family-friendly quests",
  "I enjoy taking photos",
  "I enjoy making videos",
  "I enjoy sketching outdoors",
  "I enjoy journaling",
  "I like going with friends",
  "I like going with family",
  "I like going with my partner",
  "I often walk my dog",
  "I usually have limited time",
  "I prefer free activities",
  "I prefer close-by activities",
  "I do not want intense fitness quests",
  "I want mental health focused quests",
  "I want confidence-building quests",
  "I want adventure challenges",
];

export default function OnboardingPage() {
  const router = useRouter();

  const [age, setAge] = useState("18");
  const [openSection, setOpenSection] = useState<string | null>("age");

  const [activityLevel, setActivityLevel] = useState("");
  const [timeAvailable, setTimeAvailable] = useState("");
  const [socialStyle, setSocialStyle] = useState("");

  const [hobbies, setHobbies] = useState<string[]>([]);
  const [exerciseStyles, setExerciseStyles] = useState<string[]>([]);
  const [extraInfo, setExtraInfo] = useState<string[]>([]);

  const [hobbyInput, setHobbyInput] = useState("");
  const [exerciseInput, setExerciseInput] = useState("");
  const [extraInput, setExtraInput] = useState("");

  const [loading, setLoading] = useState(false);

  const addTag = (
    value: string,
    current: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    clearInput?: React.Dispatch<React.SetStateAction<string>>
  ) => {
    const clean = value.trim();
    if (!clean) return;

    if (!current.includes(clean)) {
      setter([...current, clean]);
    }

    if (clearInput) clearInput("");
  };

  const removeTag = (
    value: string,
    current: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(current.filter((item) => item !== value));
  };

  const filteredHobbies = hobbyOptions.filter((item) =>
    item.toLowerCase().includes(hobbyInput.toLowerCase())
  );

  const filteredExercise = exerciseOptions.filter((item) =>
    item.toLowerCase().includes(exerciseInput.toLowerCase())
  );

  const filteredExtra = extraOptions.filter((item) =>
    item.toLowerCase().includes(extraInput.toLowerCase())
  );

  const handleContinue = async () => {
    if (
      !age ||
      !activityLevel ||
      !timeAvailable ||
      !socialStyle ||
      hobbies.length === 0 ||
      exerciseStyles.length === 0
    ) {
      alert("Please complete the main onboarding questions.");
      return;
    }

    const user = auth.currentUser;

    if (!user) {
      alert("No user found. Please sign in again.");
      return;
    }

    try {
      setLoading(true);

      await setDoc(
        doc(db, "users", user.uid),
        {
          name: user.displayName || "",
          email: user.email || "",
          points: 0,
          rank: "Beginner",
          streak: 0,
          badges: [],
          completedQuests: [],
          stats: {},
          onboarding: {
            age,
            activityLevel,
            timeAvailable,
            socialStyle,
            hobbies,
            exerciseStyles,
            extraInfo,
          },
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        },
        { merge: true }
      );

      router.push("/dashboard");
    } catch (error) {
      alert("Something went wrong saving your answers.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={page}>
      <section style={hero}>
        <div style={overlay}>
          <div style={pill}>Personalised setup</div>
          <h1 style={title}>Build your adventure profile.</h1>
          <p style={subtitle}>
            Your answers help Outside Quest create quests that actually fit your
            life, hobbies, fitness level, and outdoor style.
          </p>
        </div>
      </section>

      <section style={card}>
        <Accordion
          title="How old are you?"
          open={openSection === "age"}
          onClick={() => setOpenSection(openSection === "age" ? null : "age")}
          summary={`${age} years old`}
        >
          <select
            value={age}
            onChange={(e) => setAge(e.target.value)}
            style={wheelSelect}
            size={5}
          >
            {Array.from({ length: 88 }, (_, i) => i + 13).map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>
        </Accordion>

        <Accordion
          title="How active are you currently?"
          open={openSection === "activity"}
          onClick={() =>
            setOpenSection(openSection === "activity" ? null : "activity")
          }
          summary={activityLevel || "Choose one"}
        >
          <OptionGrid
            options={["Beginner", "Lightly active", "Moderate", "Active", "Very active"]}
            selected={activityLevel}
            onSelect={setActivityLevel}
          />
        </Accordion>

        <Accordion
          title="How much time do you usually have?"
          open={openSection === "time"}
          onClick={() => setOpenSection(openSection === "time" ? null : "time")}
          summary={timeAvailable || "Choose one"}
        >
          <OptionGrid
            options={["5–10 mins", "10–20 mins", "30–45 mins", "1 hour", "2+ hours"]}
            selected={timeAvailable}
            onSelect={setTimeAvailable}
          />
        </Accordion>

        <Accordion
          title="How do you enjoy activities most?"
          open={openSection === "social"}
          onClick={() =>
            setOpenSection(openSection === "social" ? null : "social")
          }
          summary={socialStyle || "Choose one"}
        >
          <OptionGrid
            options={[
              "Mostly solo",
              "With friends",
              "With family",
              "With a partner",
              "A mix of everything",
            ]}
            selected={socialStyle}
            onSelect={setSocialStyle}
          />
        </Accordion>

        <Accordion
          title="What hobbies interest you?"
          open={openSection === "hobbies"}
          onClick={() =>
            setOpenSection(openSection === "hobbies" ? null : "hobbies")
          }
          summary={hobbies.length ? `${hobbies.length} selected` : "Add hobbies"}
        >
          <TagInput
            input={hobbyInput}
            setInput={setHobbyInput}
            selected={hobbies}
            suggestions={filteredHobbies}
            placeholder="Type a hobby, e.g. photography"
            add={(value) => addTag(value, hobbies, setHobbies, setHobbyInput)}
            remove={(value) => removeTag(value, hobbies, setHobbies)}
          />
        </Accordion>

        <Accordion
          title="How do you normally exercise?"
          open={openSection === "exercise"}
          onClick={() =>
            setOpenSection(openSection === "exercise" ? null : "exercise")
          }
          summary={
            exerciseStyles.length
              ? `${exerciseStyles.length} selected`
              : "Add exercise styles"
          }
        >
          <TagInput
            input={exerciseInput}
            setInput={setExerciseInput}
            selected={exerciseStyles}
            suggestions={filteredExercise}
            placeholder="Type an exercise style, e.g. walking"
            add={(value) =>
              addTag(value, exerciseStyles, setExerciseStyles, setExerciseInput)
            }
            remove={(value) =>
              removeTag(value, exerciseStyles, setExerciseStyles)
            }
          />
        </Accordion>

        <Accordion
          title="Anything else we should know?"
          open={openSection === "extra"}
          onClick={() =>
            setOpenSection(openSection === "extra" ? null : "extra")
          }
          summary={extraInfo.length ? `${extraInfo.length} added` : "Optional"}
        >
          <TagInput
            input={extraInput}
            setInput={setExtraInput}
            selected={extraInfo}
            suggestions={filteredExtra}
            placeholder="Example: I have a dog, I have a bike"
            add={(value) => addTag(value, extraInfo, setExtraInfo, setExtraInput)}
            remove={(value) => removeTag(value, extraInfo, setExtraInfo)}
          />
        </Accordion>

        <button onClick={handleContinue} style={button}>
          {loading ? "Saving..." : "Start Adventure"}
        </button>
      </section>
    </main>
  );
}

function Accordion({
  title,
  summary,
  open,
  onClick,
  children,
}: {
  title: string;
  summary: string;
  open: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <div style={accordion}>
      <button onClick={onClick} style={accordionTop}>
        <div>
          <div style={accordionTitle}>{title}</div>
          <div style={accordionSummary}>{summary}</div>
        </div>
        <div style={chevron}>{open ? "−" : "+"}</div>
      </button>

      {open && <div style={accordionBody}>{children}</div>}
    </div>
  );
}

function OptionGrid({
  options,
  selected,
  onSelect,
}: {
  options: string[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div style={grid}>
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          style={{
            ...optionCard,
            background: selected === option ? "#163b24" : "white",
            color: selected === option ? "white" : "#163b24",
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function TagInput({
  input,
  setInput,
  selected,
  suggestions,
  placeholder,
  add,
  remove,
}: {
  input: string;
  setInput: React.Dispatch<React.SetStateAction<string>>;
  selected: string[];
  suggestions: string[];
  placeholder: string;
  add: (value: string) => void;
  remove: (value: string) => void;
}) {
  return (
    <div>
      <div style={tagRow}>
        {selected.map((item) => (
          <button key={item} onClick={() => remove(item)} style={tag}>
            {item} ×
          </button>
        ))}
      </div>

      <div style={inputRow}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          style={inputStyle}
        />
        <button onClick={() => add(input)} style={addBtn}>
          Add
        </button>
      </div>

      {input && (
        <div style={suggestionsBox}>
          {suggestions.slice(0, 8).map((item) => (
            <button key={item} onClick={() => add(item)} style={suggestion}>
              {item}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const page: React.CSSProperties = {
  minHeight: "100vh",
  background: "#eef5f1",
  color: "#102016",
};

const hero: React.CSSProperties = {
  minHeight: 340,
  backgroundImage:
    "url('https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1800&q=85')",
  backgroundSize: "cover",
  backgroundPosition: "center",
};

const overlay: React.CSSProperties = {
  minHeight: 340,
  background: "linear-gradient(rgba(6,18,12,0.62), rgba(6,18,12,0.5))",
  padding: "60px 28px",
  color: "white",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
};

const pill: React.CSSProperties = {
  width: "fit-content",
  padding: "8px 14px",
  borderRadius: 999,
  background: "rgba(255,255,255,0.16)",
  border: "1px solid rgba(255,255,255,0.22)",
  marginBottom: 18,
  fontWeight: 800,
};

const title: React.CSSProperties = {
  fontSize: "clamp(42px, 7vw, 68px)",
  lineHeight: 0.95,
  maxWidth: 800,
  margin: 0,
};

const subtitle: React.CSSProperties = {
  fontSize: 18,
  maxWidth: 660,
  lineHeight: 1.6,
  color: "rgba(255,255,255,0.9)",
  marginTop: 18,
};

const card: React.CSSProperties = {
  maxWidth: 950,
  margin: "-40px auto 60px",
  background: "rgba(255,255,255,0.96)",
  borderRadius: 34,
  padding: 28,
  boxShadow: "0 30px 80px rgba(15,23,42,0.12)",
  border: "1px solid rgba(16,32,22,0.08)",
  position: "relative",
  zIndex: 10,
};

const accordion: React.CSSProperties = {
  border: "1px solid #d8e5dd",
  borderRadius: 24,
  overflow: "hidden",
  marginBottom: 16,
  background: "white",
};

const accordionTop: React.CSSProperties = {
  width: "100%",
  border: "none",
  background: "white",
  padding: 20,
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  cursor: "pointer",
  textAlign: "left",
};

const accordionTitle: React.CSSProperties = {
  fontSize: 20,
  fontWeight: 900,
};

const accordionSummary: React.CSSProperties = {
  color: "#66786d",
  fontSize: 14,
  marginTop: 5,
};

const chevron: React.CSSProperties = {
  width: 34,
  height: 34,
  borderRadius: 999,
  background: "#eef5f1",
  display: "grid",
  placeItems: "center",
  fontSize: 24,
  fontWeight: 800,
};

const accordionBody: React.CSSProperties = {
  padding: "0 20px 20px",
};

const wheelSelect: React.CSSProperties = {
  width: "100%",
  height: 180,
  borderRadius: 20,
  border: "1px solid #d8e5dd",
  fontSize: 28,
  fontWeight: 900,
  textAlign: "center",
  padding: 12,
};

const grid: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
  gap: 12,
};

const optionCard: React.CSSProperties = {
  padding: "15px 16px",
  borderRadius: 17,
  border: "1px solid #d8e5dd",
  fontWeight: 800,
  cursor: "pointer",
  fontSize: 15,
};

const tagRow: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  gap: 10,
  marginBottom: 12,
};

const tag: React.CSSProperties = {
  border: "1px solid #cfe0d6",
  background: "#eef8f1",
  color: "#163b24",
  borderRadius: 999,
  padding: "9px 12px",
  fontWeight: 800,
  cursor: "pointer",
};

const inputRow: React.CSSProperties = {
  display: "flex",
  gap: 10,
};

const inputStyle: React.CSSProperties = {
  flex: 1,
  padding: 15,
  borderRadius: 16,
  border: "1px solid #d8e5dd",
  fontSize: 16,
};

const addBtn: React.CSSProperties = {
  background: "#163b24",
  color: "white",
  border: "none",
  borderRadius: 16,
  padding: "0 18px",
  fontWeight: 900,
  cursor: "pointer",
};

const suggestionsBox: React.CSSProperties = {
  marginTop: 12,
  display: "flex",
  flexWrap: "wrap",
  gap: 10,
};

const suggestion: React.CSSProperties = {
  border: "1px solid #d8e5dd",
  background: "white",
  borderRadius: 999,
  padding: "9px 12px",
  fontWeight: 750,
  cursor: "pointer",
  color: "#163b24",
};

const button: React.CSSProperties = {
  marginTop: 18,
  width: "100%",
  padding: 18,
  borderRadius: 18,
  border: "none",
  background: "#163b24",
  color: "white",
  fontWeight: 900,
  fontSize: 18,
  cursor: "pointer",
};