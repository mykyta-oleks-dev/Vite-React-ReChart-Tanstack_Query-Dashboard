import classes from './MenuItem.module.scss';

const MenuItem = ({
	title,
	children,
}: React.PropsWithChildren<{ title: string }>) => {
	return (
		<div className={classes.item}>
			<h3>{title}</h3>
			{children}
		</div>
	);
};

export default MenuItem;
