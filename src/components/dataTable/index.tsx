import { DataGrid } from '@mui/x-data-grid';
import classes from './index.module.scss';
import type { GridColDef } from '@mui/x-data-grid';
import { Link } from 'react-router';

type Props = {
	columns: GridColDef[];
	rows: object[];
	slug: string;
	handleDelete: (id: number) => void;
};

const DataTable = ({ columns = [], rows = [], slug, handleDelete }: Props) => {
	const actionColumn: GridColDef = {
		field: 'actions',
		headerName: 'Actions',
		width: 200,
		renderCell: ({ row: { id } }: { row: { id: number } }) => (
			<div className={classes.actions}>
				<Link to={`/${slug}/${id}`} className={classes.view}>
					<img src="/view.svg" alt="View data" />
				</Link>
				<span
					className={classes.delete}
					onClick={() => handleDelete(id)}
				>
					<img src="/delete.svg" alt="Delete row" />
				</span>
			</div>
		),
	};

	return (
		<div className={classes.dataTable}>
			<DataGrid
				className={classes.dataGrid}
				rows={rows}
				columns={[...columns, actionColumn]}
				initialState={{
					pagination: {
						paginationModel: {
							pageSize: 10,
						},
					},
				}}
				sx={{ overflowX: 'scroll' }}
				showToolbar
				pageSizeOptions={[5, 10]}
				checkboxSelection
				disableRowSelectionOnClick
				filterDebounceMs={500}
				disableColumnFilter
				disableDensitySelector
				disableColumnSelector
			/>
		</div>
	);
};

export default DataTable;
