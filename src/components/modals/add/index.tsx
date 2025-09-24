import type { GridColDef } from '@mui/x-data-grid';
import classes from './index.module.scss';

type Props = {
	slug: string;
	columns: GridColDef[];
	handleClose: () => void;
};

const AddModal = ({ handleClose, slug, columns }: Props) => {
	console.log(slug, columns, handleClose);

	const formAction = (fd: FormData) => {
		console.log(fd);
	};

	return (
		<div className={classes.add}>
			<div className={classes.modal}>
				<span className={classes.close} onClick={handleClose}>
					X
				</span>
				<h1>Add new {slug}</h1>
				<form action={formAction}>
					{columns.map((col) => {
						if (!col.type) return null;

						return (
							<div
								key={`formfield-${col.field}`}
								className={classes.item}
							>
								<label htmlFor={col.field}>
									{col.headerName}
								</label>
								<input
									type={col.type}
									name={col.field}
									id={col.field}
									placeholder={col.field}
								/>
							</div>
						);
					})}
					<button>Submit</button>
				</form>
			</div>
		</div>
	);
};

export default AddModal;
