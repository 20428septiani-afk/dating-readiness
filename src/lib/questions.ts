export type Question = {
  id: string;
  text: string;
};

export const questions: Question[] = [
  {
    id: "appropriateNextStep",
    text: "what is the most appropriate step after you exchange contact numbers with someone you are interested in and want to ask him out?",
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
