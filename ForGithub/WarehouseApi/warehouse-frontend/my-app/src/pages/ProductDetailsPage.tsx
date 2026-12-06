import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import ProductDetails from '../components/products/ProductDetails';
import Loader from '../components/ui/Loader';
import { useProductLookup } from '../hooks/useProducts';
import type { Product } from '../types/product';
export default function ProductDetailsPage() {
 const {id}=useParams(); const location=useLocation(); const {product,loading,error,search,setProduct}=useProductLookup();
 useEffect(()=>{const passed=(location.state as {product?:Product}|null)?.product;if(passed&&passed.id===Number(id)){setProduct(passed);return;}if(id&&Number(id)>0)void search(Number(id));},[id,location.state,search,setProduct]);
 if(loading)return <Loader label="Завантаження товару..."/>;
 if(error)return <div className="error-state"><b>Товар не знайдено</b><p>{error}</p></div>;
 return product?<ProductDetails product={product}/>:null;
}
