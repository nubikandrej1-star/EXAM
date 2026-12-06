import { ArrowUpRight, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types/product';
import { formatCurrency } from '../../utils/formatters';
export default function ProductCard({ product }: { product: Product }) {
  const low=product.stockQuantity<=10;
  return <Link className="product-card" to={`/products/${product.id}`}><div className="product-card-top"><div className="product-icon"><Package size={22}/></div><span className={`stock-badge ${low?'low':''}`}>{low?'Малий залишок':'В наявності'}</span></div><div className="product-category">{product.category}</div><h3>{product.name}</h3><p className="sku">SKU: {product.sku}</p><div className="product-card-bottom"><div><small>Ціна</small><b>{formatCurrency(product.price)}</b></div><div><small>Залишок</small><b>{product.stockQuantity} од.</b></div><ArrowUpRight size={18}/></div></Link>;
}
