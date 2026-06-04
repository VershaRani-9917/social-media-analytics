import type { Post } from "@/types";
import { analyzeSentiment, getSubjectivity } from "./sentiment";

const SUBREDDITS = ["technology", "worldnews", "science", "artificial", "datascience", "MachineLearning", "programming"];

const POST_TEMPLATES = [
  { text: "Breakthrough in AI technology shows promising results for healthcare diagnostics #AI #healthcare #technology", s: "positive" },
  { text: "Scientists discover new renewable energy source that could power entire cities #science #energy #green", s: "positive" },
  { text: "Amazing progress in machine learning! New model achieves state-of-the-art performance #ML #deeplearning", s: "positive" },
  { text: "Revolutionary quantum computing chip reduces processing time by 1000x #quantum #computing #innovation", s: "positive" },
  { text: "Wonderful developments in robotics! New robot assists elderly patients with precision #robotics #AI", s: "positive" },
  { text: "Outstanding new dataset released for natural language processing research #NLP #dataset #opensource", s: "positive" },
  { text: "Exciting new programming framework makes web development 10x faster #programming #webdev", s: "positive" },
  { text: "Incredible advances in cancer detection using deep learning models #cancer #AI #medicine", s: "positive" },
  { text: "Brilliant new battery technology extends EV range to over 800 miles #EV #battery #future", s: "positive" },
  { text: "Great open source contribution! Community builds free AI tools for education #AI #education #opensource", s: "positive" },
  { text: "Terrible data breach exposes millions of users private information #databreach #privacy #security", s: "negative" },
  { text: "Devastating impact of automation on jobs across manufacturing sector #automation #unemployment", s: "negative" },
  { text: "Awful working conditions at major tech companies exposed by whistleblowers #toxicworkplace #tech", s: "negative" },
  { text: "Alarming rise in AI-generated misinformation and deepfakes spreading online #deepfake #misinformation", s: "negative" },
  { text: "Terrible cybersecurity vulnerability found in critical infrastructure systems #cybersecurity #hacking", s: "negative" },
  { text: "Frightening increase in surveillance technology being misused by corporations #surveillance #privacy", s: "negative" },
  { text: "Disappointing results from climate summit fail to address carbon emissions #climate #failure", s: "negative" },
  { text: "Corrupt practices in tech industry harm small developers and startups #corruption #tech", s: "negative" },
  { text: "Python 3.12 release notes detail performance improvements and new syntax features #python #programming", s: "neutral" },
  { text: "Annual survey shows 60% of companies plan to adopt AI tools in next 2 years #AI #survey #business", s: "neutral" },
  { text: "Conference on machine learning scheduled for next month in San Francisco #ML #conference", s: "neutral" },
  { text: "University introduces updated data science curriculum for 2025 academic year #datascience #education", s: "neutral" },
  { text: "New API documentation released for popular cloud computing platform #API #cloud #documentation", s: "neutral" },
  { text: "Research team presents findings on social media usage patterns #research #socialmedia", s: "neutral" },
  { text: "Technology company announces quarterly earnings report and product roadmap #tech #earnings", s: "neutral" },
  { text: "Open source database project releases version 15 with improved performance #database #opensource", s: "neutral" },
];

function rand(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function generateSamplePosts(count: number = 300): Post[] {
  const posts: Post[] = [];
  const baseTime = Date.now() - 24 * 60 * 60 * 1000;
  const suffixes = [
    "Experts weigh in.", "Community reacts.", "Discussion thread.",
    "Breaking update.", "Latest developments.", "Big news today.",
    "Worth reading.", "Important update.", "Full story here.",
    "Share your thoughts.", "New findings.", "Key highlights."
  ];

  for (let i = 0; i < count; i++) {
    const sr = seededRandom(i * 7 + 1);
    const template = POST_TEMPLATES[Math.floor(sr * POST_TEMPLATES.length)];
    const uniqueText = `${template.text} ${suffixes[i % suffixes.length]}`;
    const hashtags = template.text.match(/#\w+/g) || [];

    const createdMs = baseTime + Math.floor(seededRandom(i * 3 + 2) * 24 * 60 * 60 * 1000);
    const createdDate = new Date(createdMs);

    const sentResult = analyzeSentiment(uniqueText);
    const subjectivity = getSubjectivity(uniqueText);

    posts.push({
      id: `post_${i.toString().padStart(4, "0")}`,
      subreddit: SUBREDDITS[Math.floor(seededRandom(i * 5 + 3) * SUBREDDITS.length)],
      title: uniqueText.substring(0, 120),
      text: uniqueText,
      score: Math.floor(seededRandom(i * 11 + 4) * 5000) + 10,
      numComments: Math.floor(seededRandom(i * 13 + 5) * 500) + 1,
      upvoteRatio: Math.round((seededRandom(i * 17 + 6) * 0.4 + 0.6) * 100) / 100,
      createdUtc: createdDate.toISOString(),
      author: `user_${rand(1000, 9999)}`,
      url: `https://reddit.com/r/example/post_${i}`,
      hashtags,
      sentiment: sentResult.label,
      sentimentScore: Math.round(sentResult.comparative * 1000) / 1000,
      subjectivity: Math.round(subjectivity * 100) / 100,
    });
  }

  return posts;
}
