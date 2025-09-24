import {
	Area,
	AreaChart,
	CartesianGrid,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';
import classes from './index.module.scss';

type Props = {
	title: string;
	xAxis: string;
	colors: string[];
	chartData: { [key: string]: number | string }[];
};

const BigChartBox = ({ title, xAxis, colors, chartData }: Props) => {
	const keys = Object.keys(chartData[0]).filter((key) => key !== xAxis);

	return (
		<div className={classes.chartBox}>
			<h3>{title}</h3>
			<div className={classes.chart}>
				<ResponsiveContainer width="99%" height="100%">
					<AreaChart
						data={chartData}
						margin={{
							top: 10,
							right: 30,
							left: 0,
							bottom: 0,
						}}
					>
						<CartesianGrid strokeDasharray="3 3" />
						<XAxis dataKey={xAxis} />
						<YAxis />
						<Tooltip />
						{keys.map((key, idx) => (
							<Area
								key={key}
								type="monotone"
								dataKey={key}
								stackId="1"
								stroke={colors[idx]}
								fill={colors[idx]}
							/>
						))}
					</AreaChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

export default BigChartBox;
