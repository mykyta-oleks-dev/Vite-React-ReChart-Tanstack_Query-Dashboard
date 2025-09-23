const menuItems: {
	title: string;
	items: { url: string; title: string; icon: string }[];
}[] = [
	{
		title: 'Menu',
		items: [
			{ url: '/', title: 'Home', icon: 'home.svg' },
			{ url: '/profile', title: 'Profile', icon: 'profile.svg' },
		],
	},
	{
		title: 'lists',
		items: [
			{
				title: 'Users',
				url: '/users',
				icon: 'user.svg',
			},
			{
				title: 'Products',
				url: '/products',
				icon: 'product.svg',
			},
			{
				title: 'Orders',
				url: '/orders',
				icon: 'order.svg',
			},
			{
				title: 'Posts',
				url: '/posts',
				icon: 'post2.svg',
			},
		],
	},
	{
		title: 'general',
		items: [
			{
				title: 'Elements',
				url: '/',
				icon: 'element.svg',
			},
			{
				title: 'Notes',
				url: '/',
				icon: 'note.svg',
			},
			{
				title: 'Forms',
				url: '/',
				icon: 'form.svg',
			},
			{
				title: 'Calendar',
				url: '/',
				icon: 'calendar.svg',
			},
		],
	},
	{
		title: 'Maintenance',
		items: [
			{
				title: 'Settings',
				url: '/',
				icon: 'setting.svg',
			},
			{
				title: 'Backups',
				url: '/',
				icon: 'backup.svg',
			},
		],
	},
	{
		title: 'analytics',
		items: [
			{
				title: 'Charts',
				url: '/',
				icon: 'chart.svg',
			},
			{
				title: 'Logs',
				url: '/',
				icon: 'log.svg',
			},
		],
	},
];

export default menuItems;
