import { useCallback, useState } from 'react';
import { productService } from '../services/productService';
import type { Product } from '../types/product';
import { getErrorMessage } from '../utils/formatters';

export function useProductLookup() {
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const search = useCallback(async (id: number) => {
    setLoading(true); setError(''); setProduct(null);
    try { setProduct(await productService.getById(id)); }
    catch (e) { setError(getErrorMessage(e)); }
    finally { setLoading(false); }
  }, []);
  return { product, loading, error, search, setProduct };
}
