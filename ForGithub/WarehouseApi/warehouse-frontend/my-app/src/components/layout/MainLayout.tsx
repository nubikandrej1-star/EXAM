import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
export default function MainLayout() { return <div className="app-shell"><Sidebar/><main className="main-area"><Header/><div className="page-content"><Outlet/></div><footer className="footer">Stockly Warehouse Management <span>Інтерфейс керування складом</span></footer></main></div>; }
