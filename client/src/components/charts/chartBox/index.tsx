import { Link } from 'react-router';
import classes from './index.module.scss';
import { Line, LineChart, ResponsiveContainer, Tooltip } from 'recharts';

type Props = {
	title: string;
	icon: string;
	chartData: object[];
	dataKey: string;
	number: string | number;
	color: string;
	percentage: number;
	percentageLabel?: string;
};
const ChartBox = ({
	title,
	icon,
	chartData,
	dataKey,
	number,
	color,
	percentage,
	percentageLabel = 'this month',
}: Props) => {
	return (
		<div className={classes.chartBox}>
			<div className={classes.boxInfo}>
				<div>
					<img src={icon} alt={title} />
					<span>{title}</span>
				</div>
				<h3>{number}</h3>
				<Link to="/" style={{ color }}>
					View All
				</Link>
			</div>
			<div className={classes.chartInfo}>
				<div className={classes.chart}>
					<ResponsiveContainer width="99%" height="100%">
						<LineChart data={chartData}>
							<Tooltip
								contentStyle={{
									background: 'transparent',
									border: 'none',
								}}
								labelStyle={{
									display: 'none',
								}}
								position={{
									x: 10,
									y: 50,
								}}
							/>
							<Line
								type="monotone"
								dataKey={dataKey}
								stroke={color}
								strokeWidth={2}
								dot={false}
							/>
						</LineChart>
					</ResponsiveContainer>
				</div>
				<div className={classes.texts}>
					<span
						className={classes.percentage}
						style={{
							color: percentage < 0 ? 'tomato' : 'limegreen',
						}}
					>
						{percentage}%
					</span>
					<span className={classes.duration}>{percentageLabel}</span>
				</div>
			</div>
		</div>
	);
};

export default ChartBox;
