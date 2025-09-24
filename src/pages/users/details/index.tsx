import Single from '../../../components/single';
import classes from './index.module.scss';

const UserDetailsPage = () => {
	return (
		<div className={classes.details}>
			<h1>User Details</h1>
			<Single />
		</div>
	);
};

export default UserDetailsPage;
