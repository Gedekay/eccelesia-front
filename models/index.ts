export type EventItem = {
  id: string;
  title: string;
  date: string;
  time: string;
  category: string;
  location: string;
  attendees: number;
  status: "Publié" | "Brouillon";
};

export type CommunityGroup = {
  id: string;
  name: string;
  category: string;
  members: number;
  meeting: string;
};

export type Announcement = {
  id: string;
  title: string;
  category: string;
  date: string;
  status: "Publié" | "Brouillon" | "À réviser";
};

export type DonationSummary = { label: string; amount: number; change: string };

export type SectionKey =
  | "overview"
  | "site"
  | "content"
  | "events"
  | "community"
  | "finance"
  | "messages"
  | "media"
  | "settings"
  | "access"
  | "schedules"
  | "leadership"
  | "membership"
  | "appointments"
  | "prayer"
  | "domains"
  | "subscriptions"
  | "notifications"
  | "privacy"
  | "operations"
  | "quality";
