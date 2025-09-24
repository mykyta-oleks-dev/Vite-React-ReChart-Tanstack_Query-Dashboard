import type { GridColDef } from '@mui/x-data-grid';
import classes from './index.module.scss';
// import { useMutation, useQueryClient } from '@tanstack/react-query';

type Props = {
	slug: string;
	columns: GridColDef[];
	handleClose: () => void;
};

const AddModal = ({ handleClose, slug, columns }: Props) => {
	// const queryClient = useQueryClient();

	// const { mutate } = useMutation({
	// 	mutationFn: () =>
	// 		fetch(`http://localhost:8800/api/${slug}`, {
	// 			method: 'POST',
	// 			headers: {
	// 				Accept: 'application/json',
	// 				'Content-Type': 'application/json',
	// 			},
	// 			body: JSON.stringify({
	// 				id: 111,
	// 				img: '',
	// 				lastName: 'Hello',
	// 				firstName: 'Test',
	// 				email: 'testme@gmail.com',
	// 				phone: '123 456 789',
	// 				createdAt: '01.02.2023',
	// 				verified: true,
	// 			}),
	// 		}),
	// 	onSuccess: () => {
	// 		queryClient.invalidateQueries({
	// 			queryKey: [slug],
	// 		});
	// 		handleClose();
	// 	},
	// });

	const formAction = (fd: FormData) => {
		console.log(fd);
		// mutate();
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
