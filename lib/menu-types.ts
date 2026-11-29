export type Item = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  popular: boolean;
};

export type Category = {
  id: string;
  name: string;
  coffee: boolean; // items here earn a free cookie
  instore: boolean; // shown, but can't be ordered online
  items: Item[];
};

export type Menu = { categories: Category[]; online: boolean };
