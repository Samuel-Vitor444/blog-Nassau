export interface Comment {
  author: string;
  text: string;
}

export interface Post {
  id: number;
  title: string;
  category: string;
  excerpt: string;
  image: string;
  date: string;
  author: string;
  content: string;
  comments: Comment[];
}

