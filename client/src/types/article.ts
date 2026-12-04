export interface Article {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  readTime: number;
  image?: string;
  createdAt: string;
  author: {
    name: string;
    avatar?: string;
  };
}
