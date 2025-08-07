export interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  stock: boolean;
  images?: string[];
  category: string;
  ratings: number;
  numReviews: number;
  createdAt: Date;
  updatedAt: Date;
}
