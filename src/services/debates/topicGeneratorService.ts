// Topic Generator Service
// Handles topic randomization for debates

export const DEBATE_TOPICS = [
  "Artificial Intelligence should be regulated by governments",
  "Social media has a negative impact on mental health",
  "Climate change requires immediate global action",
  "Universal Basic Income would benefit society",
  "Remote work is more productive than office work",
  "Privacy should be sacrificed for national security",
  "Cryptocurrency will replace traditional currency",
  "Space exploration should be a priority",
  "Genetic engineering of humans should be allowed",
  "Freedom of speech should have legal limits",
  "Nuclear energy is essential for sustainability",
  "Universal healthcare is a fundamental right",
  "Immigration policies should be more open",
  "Big Tech companies should be broken up",
  "Traditional education is outdated",
  "Minimum wage increases reduce job opportunities",
  "Renewable energy can fully replace fossil fuels",
  "Video games have a positive effect on cognitive development",
  "Vegetarianism should be encouraged globally",
  "Public transportation should be free",
  "Online learning is superior to in-person education",
  "Robots will create more jobs than they eliminate",
  "Democracy is the best form of government",
  "Autonomous vehicles should be banned",
  "NFTs have real value and utility",
];

let lastTopicIndex = -1;

// Get random topic (basic)
export const getRandomTopic = (): string => {
  const randomIndex = Math.floor(Math.random() * DEBATE_TOPICS.length);
  return DEBATE_TOPICS[randomIndex];
};

// Get random topic (weighted - avoid repeating)
export const getRandomTopicWeighted = (): string => {
  let randomIndex;

  do {
    randomIndex = Math.floor(Math.random() * DEBATE_TOPICS.length);
  } while (randomIndex === lastTopicIndex && DEBATE_TOPICS.length > 1);

  lastTopicIndex = randomIndex;
  return DEBATE_TOPICS[randomIndex];
};

// Get random topics (multiple)
export const getRandomTopics = (count: number): string[] => {
  const topics: string[] = [];
  const indexes = new Set<number>();

  while (indexes.size < Math.min(count, DEBATE_TOPICS.length)) {
    indexes.add(Math.floor(Math.random() * DEBATE_TOPICS.length));
  }

  indexes.forEach(index => {
    topics.push(DEBATE_TOPICS[index]);
  });

  return topics;
};

// Add custom topics (future enhancement)
export const addCustomTopics = (topics: string[]): void => {
  DEBATE_TOPICS.push(...topics);
};

// Get topic by index
export const getTopicByIndex = (index: number): string => {
  if (index >= 0 && index < DEBATE_TOPICS.length) {
    return DEBATE_TOPICS[index];
  }
  return DEBATE_TOPICS[0];
};

// Get all topics
export const getAllTopics = (): string[] => {
  return [...DEBATE_TOPICS];
};

// Get total topic count
export const getTopicCount = (): number => {
  return DEBATE_TOPICS.length;
};

// Search topics by keyword
export const searchTopics = (keyword: string): string[] => {
  const lowerKeyword = keyword.toLowerCase();
  return DEBATE_TOPICS.filter(topic =>
    topic.toLowerCase().includes(lowerKeyword)
  );
};
