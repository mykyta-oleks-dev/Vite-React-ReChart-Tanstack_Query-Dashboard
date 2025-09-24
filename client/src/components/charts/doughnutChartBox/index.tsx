import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import classes from './index.module.scss';

type Props = {
	title: string;
	dataKey: string;
	chartData: { name: string; value: number; color: string }[];
};

const DoughnutChartBox = ({ title, dataKey, chartData }: Props) => {
	return (
		<div className={classes.chartBox}>
			<h3>{title}</h3>
			<div className={classes.chart}>
				<ResponsiveContainer width="99%" height="100%">
					<PieChart>
						<Tooltip
							contentStyle={{
								backgroundColor: 'white',
								borderRadius: '5px',
							}}
						/>
						<Pie
							data={chartData}
							innerRadius="70%"
							outerRadius="90%"
							fill="#8884d8"
							paddingAngle={5}
							dataKey={dataKey}
						>
							{chartData.map((entry) => (
								<Cell
									key={`cell-${entry.name}`}
									fill={entry.color}
								/>
							))}
						</Pie>
					</PieChart>
				</ResponsiveContainer>
			</div>
			<div className={classes.options}>
				{chartData.map((entry) => (
					<div className={classes.option} key={entry.name}>
						<div className={classes.title}>
							<span
								className={classes.dot}
								style={{
									backgroundColor: entry.color,
								}}
							/>
							<span>{entry.name}</span>
						</div>
						<span>{entry.value}</span>
					</div>
				))}
			</div>
		</div>
	);
};

export default DoughnutChartBox;
