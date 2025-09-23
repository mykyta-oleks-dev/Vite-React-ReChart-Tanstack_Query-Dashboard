import classes from './index.module.scss';
import topDealUsers from '../../../lib/data/topDeals';

const TopDeals = () => {
	return (
		<div className={classes.topDeals}>
			<h2>Top Deals</h2>
			<ul>
				{topDealUsers.map((u) => (
					<li key={u.id}>
						<div className={classes.userData}>
							<img src={u.img} alt={u.username} />
							<div>
								<span>{u.username}</span>
								<span>{u.email}</span>
							</div>
						</div>
						<div className="amount">${u.amount}</div>
					</li>
				))}
			</ul>
		</div>
	);
};

export default TopDeals;
