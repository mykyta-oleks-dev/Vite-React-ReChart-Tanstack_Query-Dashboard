import { Link } from 'react-router';
import classes from './index.module.scss';
import MenuItem from './MenuItem';
import menuItems from '../../../lib/data/menuItems';

const Menu = () => {
	return (
		<div className={classes.menuContainer}>
			{menuItems.map((mi) => (
				<MenuItem key={`menuitem-${mi.title}`} title={mi.title}>
					<ul>
						{mi.items.map((i) => (
							<li key={`link-${i.title}`}>
								<Link to={i.url}>
									<img src={'/'+i.icon} alt={i.title} />
									<span>{i.title}</span>
								</Link>
							</li>
						))}
					</ul>
				</MenuItem>
			))}
		</div>
	);
};

export default Menu;
