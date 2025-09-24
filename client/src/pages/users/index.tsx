import type { GridColDef } from '@mui/x-data-grid';
import DataTable from '../../components/dataTable';
import classes from './index.module.scss';
import userRows from '../../lib/data/userRows';
import { useState } from 'react';
import AddModal from '../../components/modals/add';
// import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

const columns: GridColDef<(typeof userRows)[number]>[] = [
	{ field: 'id', headerName: 'ID', width: 90 },
	{
		field: 'img',
		headerName: 'Avatar',
		width: 100,
		renderCell: (params) => {
			return <img src={params.row.img || '/noavatar.png'} alt="" />;
		},
	},
	{
		field: 'firstName',
		type: 'string',
		headerName: 'First name',
		width: 150,
	},
	{
		field: 'lastName',
		type: 'string',
		headerName: 'Last name',
		width: 150,
	},
	{
		field: 'email',
		type: 'string',
		headerName: 'Email',
		width: 200,
	},
	{
		field: 'phone',
		type: 'string',
		headerName: 'Phone',
		width: 200,
	},
	{
		field: 'createdAt',
		headerName: 'Created At',
		width: 200,
		type: 'string',
	},
	{
		field: 'verified',
		headerName: 'Verified',
		width: 150,
		type: 'boolean',
	},
];

const UsersPage = () => {
	const [open, setOpen] = useState(false);
	const data = userRows;

	// const { data, isLoading } = useQuery<void, Error, typeof userRows>({
	// 	queryKey: ['users'],
	// 	queryFn: () =>
	// 		fetch('http://localhost:8800/api/users').then((res) => res.json()),
	// });

	// const queryClient = useQueryClient();

	// const { mutate } = useMutation({
	// 	mutationFn: (id: number) =>
	// 		fetch('http://localhost:8800/api/users/' + id, {
	// 			method: 'DELETE',
	// 		}),
	// 	onSuccess: () => {
	// 		queryClient.invalidateQueries({
	// 			queryKey: ['users'],
	// 		});
	// 	},
	// });

	const onDelete = (id: number) => {
		console.log(id);
		// mutate(id);
	};

	return (
		<div className={classes.users}>
			<div className={classes.info}>
				<h1>Users</h1>
				<button type="button" onClick={() => setOpen(true)}>
					Add New User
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
					slug="users"
					columns={columns}
				/>
			)}
		</div>
	);
};

export default UsersPage;
