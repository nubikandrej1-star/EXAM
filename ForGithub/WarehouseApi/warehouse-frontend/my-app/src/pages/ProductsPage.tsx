import { useState } from 'react';
import type { FormEvent } from 'react';
import { Search, PackageSearch, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductDetails from '../components/products/ProductDetails';
import Loader from '../components/ui/Loader';
import Button from '../components/ui/Button';
import { useProductLookup } from '../hooks/useProducts';
export default function ProductsPage() {
 const [id,setId]=useState(''); const {product,loading,error,search}=useProductLookup();
 const submit=(e:FormEvent)=>{e.preventDefault();const value=Number(id);if(Number.isInteger(value)&&value>0)void search(value);};
 return <><div className="welcome-row"><div><div className="eyebrow">СКЛАДСЬКИЙ ОБЛІК</div><h2>Пошук товарів</h2><p>Знайдіть позицію за унікальним ідентифікатором.</p></div><Link to="/products/new" className="btn btn-primary">+ Новий товар</Link></div>
 <section className="search-panel"><div className="search-symbol"><PackageSearch size={25}/></div><div className="search-copy"><h3>Знайти товар у базі</h3><p>Введіть числовий ID товару, щоб отримати його дані з API.</p><form className="search-form" onSubmit={submit}><div className="search-input-wrap"><Search size={18}/><input type="number" min="1" value={id} onChange={e=>setId(e.target.value)} placeholder="Наприклад, 1" required/></div><Button type="submit" disabled={loading||!id}>Знайти <ArrowRight size={16}/></Button></form></div></section>
 {loading&&<Loader label="Отримуємо товар із сервера..."/>}{error&&<div className="error-state"><b>Не вдалося отримати товар</b><p>{error}</p><small>Переконайтеся, що такий ID існує та бекенд запущений.</small></div>}{product&&<div className="result-section"><div className="result-label">РЕЗУЛЬТАТ ПОШУКУ</div><ProductDetails product={product}/></div>}
 {!loading&&!error&&!product&&<div className="empty-state"><div><PackageSearch size={30}/></div><h3>Тут з’явиться знайдений товар</h3><p>Пошук виконується безпосередньо через Warehouse API. Список усіх товарів наразі сервером не надається.</p></div>}</>;
}
