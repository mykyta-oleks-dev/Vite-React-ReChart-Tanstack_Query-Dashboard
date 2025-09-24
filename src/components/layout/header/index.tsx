import classes from './index.module.scss';

const Header = () => {
	return (
		<header className={classes.header}>
			<div className={classes.logo}>
				<img src="/logo.svg" alt="Logo" />
				<span>Dashboard</span>
			</div>
			<div className={classes.icons}>
				<img src="/search.svg" alt="Search" />
				<img src="/app.svg" alt="App" />
				<img src="/expand.svg" alt="Expand" />
				<div className={classes.notifications}>
					<img src="/notifications.svg" alt="Notifications" />
					<span>1</span>
				</div>
				<div className={classes.user}>
					<img
						src="https://images.pexels.com/photos/33559617/pexels-photo-33559617.jpeg?auto=compress&cs=tinysrgb&lazy=load"
						alt=""
					/>
					<span>Jane</span>
				</div>
				<img src="/settings.svg" alt="Settings gear" />
			</div>
		</header>
	);
};

export default Header;
