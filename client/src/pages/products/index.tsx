import { useState } from 'react';
import DataTable from '../../components/dataTable';
import AddModal from '../../components/modals/add';
import classes from './index.module.scss';
import productRows from '../../lib/data/productRows';
import type { GridColDef } from '@mui/x-data-grid';
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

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
	const data = productRows;

	// const { data, isLoading } = useQuery<void, Error, typeof productRows>({
	// 	queryKey: ['products'],
	// 	queryFn: () =>
	// 		fetch('http://localhost:8800/api/products').then((res) =>
	// 			res.json()
	// 		),
	// });

	// const queryClient = useQueryClient();

	// const { mutate } = useMutation({
	// 	mutationFn: (id: number) =>
	// 		fetch('http://localhost:8800/api/products/' + id, {
	// 			method: 'DELETE',
	// 		}),
	// 	onSuccess: () => {
	// 		queryClient.invalidateQueries({
	// 			queryKey: ['products'],
	// 		});
	// 	},
	// });

	const onDelete = (id: number) => {
		// mutate(id);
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
			{/* {isLoading && <p>Loading...</p>} */}
			{data && (
				<DataTable
					slug="products"
					handleDelete={onDelete}
					columns={columns}
					rows={data}
				/>
			)}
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
