type TProductId = number;

type TCreateProduct = {
  name: string;
  description: string;
  image: string;
  price: number;
};

type TEditProduct = {
  name?: string;
  description?: string;
  image?: string;
  price?: number;
};

export type { TProductId, TCreateProduct, TEditProduct };
