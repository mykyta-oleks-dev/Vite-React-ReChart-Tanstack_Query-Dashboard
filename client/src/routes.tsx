import { createBrowserRouter } from 'react-router';
import HomePage from './pages/home';
import ProductsPage from './pages/products';
import UsersPage from './pages/users';
import Layout from './components/layout';
import LoginPage from './pages/login';
import ProductDetailsPage from './pages/products/details';
import UserDetailsPage from './pages/users/details';

const router = createBrowserRouter([
	{
		path: '/',
		element: <Layout />,
		children: [
			{ index: true, element: <HomePage /> },
			{
				path: 'products',
				children: [
					{ index: true, element: <ProductsPage /> },
					{ path: ':id', element: <ProductDetailsPage /> },
				],
			},
			{
				path: 'users',
				children: [
					{ index: true, element: <UsersPage /> },
					{ path: ':id', element: <UserDetailsPage /> },
				],
			},
		],
	},
	{
		path: '/login',
		element: <LoginPage />,
	},
]);

export default router;
