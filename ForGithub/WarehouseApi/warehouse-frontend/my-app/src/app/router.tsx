import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '../components/layout/MainLayout';
import DashboardPage from '../pages/DashboardPage';
import ProductsPage from '../pages/ProductsPage';
import ProductDetailsPage from '../pages/ProductDetailsPage';
import CreateProductPage from '../pages/CreateProductPage';
import NotFoundPage from '../pages/NotFoundPage';
export const router=createBrowserRouter([{path:'/',element:<MainLayout/>,children:[{index:true,element:<DashboardPage/>},{path:'products',element:<ProductsPage/>},{path:'products/new',element:<CreateProductPage/>},{path:'products/:id',element:<ProductDetailsPage/>},{path:'*',element:<NotFoundPage/>}]}]);
