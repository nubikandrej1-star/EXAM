export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string;
  price: number;
  stockQuantity: number;
  category: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string | null;
}

// Назва поля Stock відповідає PureCreateProductCommand у бекенді.
export interface CreateProductPayload {
  name: string;
  sku: string;
  description: string;
  price: number;
  stock: number;
  category: string;
}
