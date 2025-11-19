export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tags: string[];
  content?: string;  // Article body content
  dek?: string;      // Optional short summary/dek
  section?: string;  // Article section
}

export interface PostCardProps extends Post {
  section?: string;
  showRedRule?: boolean;
}
