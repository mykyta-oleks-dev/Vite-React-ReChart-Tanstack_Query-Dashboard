import ChartBox from '../../components/charts/chartBox';
import TopDeals from '../../components/topDeals';
import classes from './index.module.scss';
import {
	chartBoxUser,
	chartBoxProduct,
	chartBoxRevenue,
	chartBoxConversion,
	barChartBoxRevenue,
	barChartBoxVisit,
	doughnutChartBoxLeads,
} from '../../lib/data/chartsData';
import BarChartBox from '../../components/charts/barChartBox';
import DoughnutChartBox from '../../components/charts/doughnutChartBox';

const HomePage = () => {
	return (
		<div className={classes.home}>
			<div className={classes.box}>
				<TopDeals />
			</div>
			<div className={classes.box}>
				<ChartBox {...chartBoxUser} />
			</div>
			<div className={classes.box}>
				<ChartBox {...chartBoxProduct} />
			</div>
			<div className={classes.box}>
				<DoughnutChartBox {...doughnutChartBoxLeads} />
			</div>
			<div className={classes.box}>
				<ChartBox {...chartBoxRevenue} />
			</div>
			<div className={classes.box}>
				<ChartBox {...chartBoxConversion} />
			</div>
			<div className={classes.box}>Box 7</div>
			<div className={classes.box}>
				<BarChartBox {...barChartBoxRevenue} />
			</div>
			<div className={classes.box}>
				<BarChartBox {...barChartBoxVisit} />
			</div>
		</div>
	);
};

export default HomePage;
