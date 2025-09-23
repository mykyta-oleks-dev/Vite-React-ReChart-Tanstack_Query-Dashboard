import { createBrowserRouter } from 'react-router';
import HomePage from './pages/home';
import ProductsPage from './pages/products';
import UsersPage from './pages/users';
import Layout from './components/layout';
import LoginPage from './pages/login';

const router = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{ index: true, element: <HomePage /> },
			{ path: 'products', element: <ProductsPage /> },
			{ path: 'users', element: <UsersPage /> },
		],
	},
	{
		path: '/login',
		element: <LoginPage />,
	},
]);

export default router;
