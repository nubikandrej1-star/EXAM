import { Boxes, LayoutDashboard, PackagePlus, Warehouse } from 'lucide-react';
import { NavLink } from 'react-router-dom';
export default function Sidebar() {
  return <aside className="sidebar"><div className="brand"><div className="brand-mark"><Warehouse size={22}/></div><div><b>stockly</b><small>WAREHOUSE SYSTEM</small></div></div><div className="nav-caption">РОБОЧИЙ ПРОСТІР</div><nav>
    <NavLink to="/" end><LayoutDashboard size={18}/>Огляд</NavLink>
    <NavLink to="/products"><Boxes size={18}/>Товари</NavLink>
    <NavLink to="/products/new"><PackagePlus size={18}/>Новий товар</NavLink>
  </nav><div className="sidebar-bottom"><div className="status-dot"/> API workspace <span>v1.0</span></div></aside>;
}
