export const getQuestImage = (quest: {
  title: string;
  category: string;
  tags: string[];
}) => {
  const text = `${quest.title} ${quest.category} ${quest.tags.join(" ")}`.toLowerCase();

  if (text.includes("sunset")) {
    return "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("sunrise")) {
    return "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("pickleball")) {
    return "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("tennis")) {
    return "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("art") || text.includes("sketch") || text.includes("paint")) {
    return "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("photography") || text.includes("photo")) {
    return "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("dog")) {
    return "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("bike") || text.includes("cycling")) {
    return "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("run") || text.includes("fitness")) {
    return "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("walk") || text.includes("walking")) {
    return "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("beach") || text.includes("swim") || text.includes("water")) {
    return "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("hike") || text.includes("trail") || text.includes("bushwalk")) {
    return "https://images.unsplash.com/photo-1551632811-561732d1e306?auto=format&fit=crop&w=1200&q=85";
  }

  if (text.includes("mindfulness") || text.includes("quiet")) {
    return "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?auto=format&fit=crop&w=1200&q=85";
  }

  return "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=85";
};