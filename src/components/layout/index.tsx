import { Outlet } from 'react-router';
import Header from './header';
import Footer from './footer';
import classes from './styles.module.scss';
import Menu from './menu';

const Layout = () => {
	return (
		<div className={classes.root}>
			<Header />
			<main>
				<Menu />
				<div className={classes.content}>
					<Outlet />
				</div>
			</main>
			<Footer />
		</div>
	);
};

export default Layout;
