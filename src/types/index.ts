export interface Todo {
  _id: string;
  title: string;
  description?: string;
  completed: boolean;
  dueDate?: string;
  createdAt: number;
  order: number;
}

export type ThemeType = 'light' | 'dark';

export interface Theme {
  background: string;
  cardBg: string;
  text: string;
  textMuted: string;
  border: string;
  checkCircle: string;
  completedText: string;
  shadow: string;
  gradient: string[];
  activeFilter: string;
}