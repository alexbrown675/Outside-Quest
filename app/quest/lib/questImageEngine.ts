export const getQuestImage = (quest: {
  title: string;
  category: string;
  tags: string[];
}) => {
  const text = `${quest.title} ${quest.category} ${quest.tags.join(" ")}`.toLowerCase();

  if (text.includes("dog")) {
    return "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("sunset")) {
    return "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("sunrise")) {
    return "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("beach") || text.includes("water") || text.includes("swim")) {
    return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85";
  }

  if (
    text.includes("sport") ||
    text.includes("tennis") ||
    text.includes("pickleball") ||
    text.includes("lawn bowls") ||
    text.includes("rowing")
  ) {
    return "https://images.unsplash.com/photo-1526676037777-05a232554f77?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("walk") || text.includes("walking")) {
    return "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("run") || text.includes("fitness") || text.includes("cycling") || text.includes("bike")) {
    return "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("art") || text.includes("sketch") || text.includes("paint") || text.includes("creative")) {
    return "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("photography") || text.includes("photo")) {
    return "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("mindfulness") || text.includes("quiet")) {
    return "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85";
  }

  return "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85";
};