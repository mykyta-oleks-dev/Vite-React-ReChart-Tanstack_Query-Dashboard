import { useState } from 'react';
import DataTable from '../../components/dataTable';
import AddModal from '../../components/modals/add';
import classes from './index.module.scss';
import productRows from '../../lib/data/productRows';
import type { GridColDef } from '@mui/x-data-grid';

const columns: GridColDef<(typeof productRows)[number]>[] = [
	{ field: 'id', headerName: 'ID', width: 90 },
	{
		field: 'img',
		headerName: 'Image',
		width: 100,
		renderCell: (params) => {
			return <img src={params.row.img || '/noavatar.png'} alt="" />;
		},
	},
	{
		field: 'title',
		type: 'string',
		headerName: 'Title',
		width: 250,
	},
	{
		field: 'color',
		type: 'string',
		headerName: 'Color',
		width: 150,
	},
	{
		field: 'price',
		type: 'string',
		headerName: 'Price',
		width: 200,
	},
	{
		field: 'producer',
		headerName: 'Producer',
		type: 'string',
		width: 200,
	},
	{
		field: 'createdAt',
		headerName: 'Created At',
		width: 200,
		type: 'string',
	},
	{
		field: 'inStock',
		headerName: 'In Stock',
		width: 150,
		type: 'boolean',
	},
];

const ProductsPage = () => {
	const [open, setOpen] = useState(false);

	const onDelete = (id: number) => {
		console.log(id);
	};

	return (
		<div className={classes.products}>
			<div className={classes.info}>
				<h1>Products</h1>
				<button type="button" onClick={() => setOpen(true)}>
					Add New Product
				</button>
			</div>
			<DataTable
				slug="products"
				handleDelete={onDelete}
				columns={columns}
				rows={productRows}
			/>
			{open && (
				<AddModal
					handleClose={() => setOpen(false)}
					slug="products"
					columns={columns}
				/>
			)}
		</div>
	);
};

export default ProductsPage;
