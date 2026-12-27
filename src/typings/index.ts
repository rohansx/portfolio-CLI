export interface Command {
  name: string;
  icon: string;
  description: string;
  execute: (app: any) => React.ReactNode;
}

export type Commands = Map<string, Command>;

export interface AppState {
  record: {
    command: string;
    output: React.ReactNode;
  }[];
  commands: Commands;
  projectDataLoaded: boolean;
  projectData?: any[];
  userDataLoaded: boolean;
  userData?: any;
  blogData?: BlogPost[];
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  slug: string;
  summary: string;
  content: string;
  author: string;
  /** Date of the last real change to the text. */
  updated?: string;
  /** Shown above the post: what changed since it was written. */
  note?: string;
  /** Kept for old links, but not recommended. */
  older?: boolean;
  /** What to read after this one, and the reason. */
  next?: { id: string; why: string };
}

export interface InputManagerState {
  value: string;
  suggestedValue: string;
}

export interface ListElementProps {
  icon: string;
  name: string;
  link?: string;
  description: string;
  help?: boolean;
}
