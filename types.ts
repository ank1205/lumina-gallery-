
export interface Photo {
  id: string;
  url: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  isFavorite: boolean;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
  imageUrl: string;
}

export interface Album {
  id: string;
  name: string;
  count: number;
  imageUrl: string;
  isFavorite?: boolean;
  isHidden?: boolean;
}
