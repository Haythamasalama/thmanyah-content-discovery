export class Program {
  id: string;
  title: string;
  description: string;
  category: string;
  language: string;
  duration: number;
  publishDate?: Date;
  tags: string[];
  viewCount: number;
  thumbnailUrl?: string;
  createdAt: Date;
  updatedAt: Date;
  score?: number; // Relevance score from search
}