import Single from '../../../components/single';
import { singleProduct } from '../../../lib/data/singleDataDetails';
import classes from './index.module.scss';

const ProductDetailsPage = () => {
	return (
		<div className={classes.details}>
			<h1>Product details</h1>
			<Single {...singleProduct} />
		</div>
	);
};

export default ProductDetailsPage;
