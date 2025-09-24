import {
	CartesianGrid,
	Legend,
	Line,
	LineChart,
	ResponsiveContainer,
	Tooltip,
	XAxis,
	YAxis,
} from 'recharts';
import classes from './index.module.scss';

type Props = {
	id: number;
	img?: string;
	title: string;
	info?: object;
	chart: {
		dataKeys: { name: string; color: string }[];
		data: object[];
	};
	activities?: { time: string; text: string }[];
};

const Single = ({ img, title, info, chart, activities }: Props) => {
	return (
		<div className={classes.single}>
			<div className={classes.view}>
				<div className={classes.info}>
					<div className={classes.top}>
						{img && <img src={img} alt={title} />}
						<h2>{title}</h2>
						<button type="button">Delete</button>
					</div>
					{info && (
						<div className={classes.details}>
							{Object.entries(info).map(([key, value]) => (
								<div key={key} className={classes.item}>
									<span className={classes.title}>{key}</span>
									<span>{value}</span>
								</div>
							))}
						</div>
					)}
				</div>
				<hr />
				<div className={classes.chart}>
					<ResponsiveContainer width="99%" height="100%">
						<LineChart
							data={chart.data}
							margin={{
								top: 5,
								right: 30,
								left: 20,
								bottom: 5,
							}}
						>
							<CartesianGrid strokeDasharray="3 3" />
							<XAxis dataKey="name" />
							<YAxis />
							<Tooltip />
							<Legend />
							{chart.dataKeys.map((dk) => (
								<Line
									key={dk.name}
									type="monotone"
									dataKey={dk.name}
									stroke={dk.color}
									activeDot={{ r: 8 }}
								/>
							))}
						</LineChart>
					</ResponsiveContainer>
				</div>
			</div>
			<div className={classes.activities}>
				<h3>Latest Activities</h3>
				<ul>
					{activities?.map((a) => (
						<li key={a.time}>
							<div>
								<p>{a.text}</p>
								<time dateTime={a.time}>{a.time}</time>
							</div>
						</li>
					))}
					{!activities?.length && <p>No activity is detected</p>}
				</ul>
			</div>
		</div>
	);
};

export default Single;
