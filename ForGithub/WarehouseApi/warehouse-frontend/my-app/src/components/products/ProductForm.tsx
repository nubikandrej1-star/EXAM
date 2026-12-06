import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { ArrowLeft, Check, PackagePlus } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productService } from '../../services/productService';
import type { CreateProductPayload } from '../../types/product';
import Button from '../ui/Button';

const schema = z.object({
  name: z.string().trim().min(2, 'Вкажіть назву (мінімум 2 символи)').max(200),
  sku: z.string().trim().min(2, 'Вкажіть артикул').max(50),
  description: z.string().max(1000, 'Максимум 1000 символів').default(''),
  price: z.coerce.number().positive('Ціна має бути більшою за 0'),
  stock: z.coerce.number().int('Кількість має бути цілим числом').min(0, 'Залишок не може бути від’ємним'),
  category: z.string().trim().min(2, 'Вкажіть категорію').max(100),
});
type FormValues = z.input<typeof schema>;
type SubmittedValues = z.output<typeof schema>;

export default function ProductForm() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormValues, unknown, SubmittedValues>({
    resolver: zodResolver(schema), defaultValues: { name: '', sku: '', description: '', price: 0, stock: 0, category: 'Electronics' }
  });
  const onSubmit = async (values: SubmittedValues) => {
    try {
      const payload: CreateProductPayload = { ...values, price: Number(values.price), stock: Number(values.stock) };
      const created = await productService.create(payload);
      toast.success('Товар успішно створено');
      navigate(`/products/${created.id}`, { state: { product: created } });
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Не вдалося створити товар');
    }
  };
  return <div className="form-page"><Link to="/products" className="back-link"><ArrowLeft size={16}/> Назад до товарів</Link><div className="form-heading"><div className="form-heading-icon"><PackagePlus size={23}/></div><div><h2>Новий товар</h2><p>Заповніть інформацію, щоб додати позицію до складської системи.</p></div></div>
    <form className="product-form" onSubmit={handleSubmit(onSubmit)} noValidate><div className="form-section-title"><span>01</span><div><b>Основна інформація</b><small>Назва та ідентифікація товару</small></div></div>
      <div className="form-grid"><label className="field field-full">Назва товару<input placeholder="Наприклад, Монітор LG UltraFine" {...register('name')}/>{errors.name&&<em>{errors.name.message}</em>}</label>
      <label className="field">Артикул (SKU)<input placeholder="MON-LG-004" {...register('sku')}/>{errors.sku&&<em>{errors.sku.message}</em>}</label>
      <label className="field">Категорія<select {...register('category')}><option value="Electronics">Electronics</option><option value="Accessories">Accessories</option><option value="Furniture">Furniture</option><option value="Office">Office</option><option value="Other">Other</option></select>{errors.category&&<em>{errors.category.message}</em>}</label>
      <label className="field field-full">Опис<textarea rows={4} placeholder="Короткий опис та характеристики товару" {...register('description')}/>{errors.description&&<em>{errors.description.message}</em>}</label></div>
      <div className="form-section-title second"><span>02</span><div><b>Ціна та залишки</b><small>Початкові дані обліку</small></div></div>
      <div className="form-grid"><label className="field">Ціна (₴)<input type="number" min="0.01" step="0.01" placeholder="0.00" {...register('price')}/>{errors.price&&<em>{errors.price.message}</em>}</label><label className="field">Кількість на складі<input type="number" min="0" step="1" placeholder="0" {...register('stock')}/>{errors.stock&&<em>{errors.stock.message}</em>}</label></div>
      <div className="form-actions"><span>Поля перевіряються перед відправленням</span><Button type="submit" disabled={isSubmitting}>{isSubmitting?'Збереження...':<><Check size={17}/> Створити товар</>}</Button></div>
    </form></div>;
}
