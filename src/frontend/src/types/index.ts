export interface NavLink {
  label: string;
  href: string;
}

export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: string;
  category: MenuCategory;
  badge?: string;
}

export type MenuCategory = "north-indian" | "snacks" | "beverages";

export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  profileUrl?: string;
}

export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  span?: "wide" | "tall" | "normal";
}

export interface Service {
  id: number;
  icon: string;
  title: string;
  description: string;
}

export interface ContactInfo {
  phone: string;
  address: string;
  hours: string;
  mapEmbedUrl: string;
}
