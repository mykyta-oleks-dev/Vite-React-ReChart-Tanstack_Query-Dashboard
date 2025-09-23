import TopDeals from '../../components/charts/topDeals';
import classes from './index.module.scss';

const HomePage = () => {
	return (
		<div className={classes.home}>
			<div className={classes.box}>
				<TopDeals />
			</div>
			<div className={classes.box}>Box 2</div>
			<div className={classes.box}>Box 3</div>
			<div className={classes.box}>Box 4</div>
			<div className={classes.box}>Box 5</div>
			<div className={classes.box}>Box 6</div>
			<div className={classes.box}>Box 7</div>
			<div className={classes.box}>Box 8</div>
			<div className={classes.box}>Box 9</div>
		</div>
	);
};

export default HomePage;
