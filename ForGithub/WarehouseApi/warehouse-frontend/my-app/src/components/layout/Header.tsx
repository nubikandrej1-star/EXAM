import { Bell } from 'lucide-react';
import { useLocation } from 'react-router-dom';
const titles: Record<string,string> = {'/':'Огляд складу','/products':'Каталог товарів','/products/new':'Створення товару'};
export default function Header() { const location=useLocation(); const title=location.pathname.startsWith('/products/') && location.pathname!='/products/new' ? 'Інформація про товар' : titles[location.pathname] || 'Склад'; return <header className="topbar"><div><div className="eyebrow">WAREHOUSE / MANAGEMENT</div><h1>{title}</h1></div><div className="top-actions"><div className="api-pill"><span/> API підключення</div><button className="icon-button" aria-label="Сповіщення"><Bell size={19}/></button><div className="avatar">WM</div></div></header>; }
