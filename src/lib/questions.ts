export type Question = {
  id: string;
  text: string;
};

export const questions: Question[] = [
  {
    id: "appropriateNextStep",
    text: "After exchanging contact numbers with someone I like, I immediately ask them out on a date.",
  },
  {
    id: "pastRelationships",
    text: "I often find myself thinking about past relationships.",
  },
  {
    id: "relationshipWork",
    text: "I believe a successful relationship requires constant work and compromise.",
  },
  {
    id: "clearOnPartner",
    text: "I am clear about what I am looking for in a partner.",
  },
  {
    id: "happySingle",
    text: "I feel whole and happy even when I am single.",
  },
  {
    id: "conflictAvoidance",
    text: "I tend to avoid confrontations or difficult conversations in relationships.",
  },
  {
    id: "trustIssues",
    text: "I find it hard to fully trust a new romantic partner.",
  },
];

export const answerOptions = [
  { value: 1, label: "Strongly Disagree" },
  { value: 2, label: "Disagree" },
  { value: 3, label: "Neutral" },
  { value: 4, label: "Agree" },
  { value: 5, label: "Strongly Agree" },
];
