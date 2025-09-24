import { Bar, BarChart, ResponsiveContainer, Tooltip } from 'recharts';
import classes from './index.module.scss';

type Props = {
	title: string;
	dataKey: string;
	chartData: object[];
	color: string;
};

const BarChartBox = ({ title, dataKey, chartData, color }: Props) => {
	return (
		<div className={classes.chartBox}>
			<h3>{title}</h3>
			<div className={classes.chart}>
				<ResponsiveContainer width="99%" height="100%">
					<BarChart data={chartData}>
						<Tooltip
							contentStyle={{
								backgroundColor: '#2a3447',
								borderRadius: '5px',
							}}
							labelStyle={{
								display: 'none',
							}}
							cursor={{
								fill: 'none',
							}}
						/>
						<Bar dataKey={dataKey} fill={color} />
					</BarChart>
				</ResponsiveContainer>
			</div>
		</div>
	);
};

export default BarChartBox;
