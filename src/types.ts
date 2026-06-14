export interface MenuItem {
  id: string;
  title: string;
  description: string;
  category: string;
  tag?: string;
  image: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
}
