/**
 * Типи для роботи з тваринами (Pet)
 */

export type Category = {
  id?: number;
  name?: string;
};

export type Tag = {
  id?: number;
  name?: string;
};

export type PetStatus = 'available' | 'pending' | 'sold';

export type Pet = {
  id?: number;
  name: string;
  category?: Category;
  photoUrls: string[];
  tags?: Tag[];
  status?: PetStatus;
};
