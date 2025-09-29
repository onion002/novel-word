export interface NovelContent {
  id: string;
  title: string;
  content: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface AppSettings {
  documentName: string;
  userName: string;
  currentNovelId: string | null;
  typingSpeed: number;
}