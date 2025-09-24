import Single from '../../../components/single';
import { singleUser } from '../../../lib/data/singleDataDetails';
import classes from './index.module.scss';

const UserDetailsPage = () => {
	return (
		<div className={classes.details}>
			<h1>User Details</h1>
			<Single {...singleUser} />
		</div>
	);
};

export default UserDetailsPage;
