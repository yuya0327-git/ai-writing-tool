// Blog generation parameters
export interface BlogParams {
  theme: string;
  tone: "professional" | "casual" | "academic";
  length: "short" | "medium" | "long";
  keywords?: string[];
}

// Email generation parameters
export interface EmailParams {
  subject: string;
  context: string;
  recipient: "boss" | "colleague" | "client" | "subordinate";
  tone: "formal" | "polite" | "casual";
  emailType: "report" | "request" | "reply" | "apology";
}

// Summary generation parameters
export interface SummaryParams {
  text: string;
  style: "bullet" | "paragraph" | "keypoints";
  length: "short" | "medium" | "detailed";
}
