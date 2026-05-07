import { questBank, QuestTemplate } from "./questBank";

export type UserQuestProfile = {
  activityLevel?: string;
  timeAvailable?: string;
  socialStyle?: string;
  hobbies?: string[];
  exerciseStyles?: string[];
  extraInfo?: string[];
};

const getWeekKey = () => {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 1);
  const days = Math.floor((now.getTime() - start.getTime()) / 86400000);
  const week = Math.ceil((days + start.getDay() + 1) / 7);

  return `${now.getFullYear()}-week-${week}`;
};

const scoreQuest = (quest: QuestTemplate, profile: UserQuestProfile) => {
  const answers = [
    profile.activityLevel,
    profile.timeAvailable,
    profile.socialStyle,
    ...(profile.hobbies || []),
    ...(profile.exerciseStyles || []),
    ...(profile.extraInfo || []),
  ]
    .filter(Boolean)
    .map((item) => String(item).toLowerCase());

  let score = 0;

  quest.tags.forEach((tag) => {
    if (answers.includes(tag.toLowerCase())) {
      score += 10;
    }
  });

  if (profile.activityLevel && quest.tags.includes(profile.activityLevel)) {
    score += 8;
  }

  if (profile.timeAvailable && quest.time === profile.timeAvailable) {
    score += 5;
  }

  return score;
};

const shuffleWithSeed = <T,>(items: T[], seed: string): T[] => {
  let hash = 0;

  for (let i = 0; i < seed.length; i++) {
    hash = (hash << 5) - hash + seed.charCodeAt(i);
    hash |= 0;
  }

  const array = [...items];

  for (let i = array.length - 1; i > 0; i--) {
    hash = (hash * 9301 + 49297) % 233280;
    const random = Math.abs(hash / 233280);
    const j = Math.floor(random * (i + 1));

    [array[i], array[j]] = [array[j], array[i]];
  }

  return array;
};

export const generateWeeklyQuests = (
  profile: UserQuestProfile,
  userId: string,
  amount = 7
) => {
  const weekKey = getWeekKey();

  const scored = questBank
    .map((quest) => ({
      ...quest,
      matchScore: scoreQuest(quest, profile),
    }))
    .sort((a, b) => b.matchScore - a.matchScore);

  const strongMatches = scored.filter((quest) => quest.matchScore > 0);
  const fallback = scored.filter((quest) => quest.matchScore === 0);

  const shuffledMatches = shuffleWithSeed(strongMatches, `${userId}-${weekKey}-matches`);
  const shuffledFallback = shuffleWithSeed(fallback, `${userId}-${weekKey}-fallback`);

  const weeklyQuests = [...shuffledMatches, ...shuffledFallback].slice(0, amount);

  return {
    weekKey,
    quests: weeklyQuests,
  };
};