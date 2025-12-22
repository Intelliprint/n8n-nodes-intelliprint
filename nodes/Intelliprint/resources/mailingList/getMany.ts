import type {INodeProperties} from 'n8n-workflow';



const showOnlyForMailingListGetMany = {
	operation: ['getMany'],
	resource: ['mailingList'],
};



export const mailingListGetManyDescription: INodeProperties[] = [
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		displayOptions: {
			show: {
				...showOnlyForMailingListGetMany
			},
		},
		typeOptions: {
			minValue: 1,
			maxValue: 1000,
		},
		default: 50,
		routing: {
			send: {
				type: 'query',
				property: 'limit',
			},
			output: {
				maxResults: '={{$value}}',
			},
		},
		description: 'Max number of results to return',
	},
	{
		displayName: 'Skip',
		name: 'skip',
		type: 'number',
		displayOptions: {
			show: {
				...showOnlyForMailingListGetMany
			},
		},
		typeOptions: {
			minValue: 0,
			maxValue: Infinity,
		},
		default: 0,
		routing: {
			send: {
				type: 'query',
				property: 'skip',
			},
		},
		description: 'Number of results to skip (for pagination)',
	},
	{
		displayName: 'Sort Field',
		name: 'sort_field',
		type: 'options',
		displayOptions: {
			show: {
				...showOnlyForMailingListGetMany
			},
		},
		default: 'created',
		options: [
			{
				name: 'Created',
				value: 'created',
			},
			{
				name: 'Name',
				value: 'name',
			},
			{
				name: 'Recipients Count',
				value: 'recipients',
			},
		],
		routing: {
			send: {
				type: 'query',
				property: 'sort_field',
			},
		},
		description: 'Field to sort by. By default, results are sorted by created date in descending order.',
	},
	{
		displayName: 'Sort Order',
		name: 'sort_order',
		type: 'options',
		displayOptions: {
			show: {
				...showOnlyForMailingListGetMany
			},
		},
		options: [
			{
				name: 'Ascending',
				value: 'asc',
			},
			{
				name: 'Descending',
				value: 'desc',
			}
		],
		default: 'desc',
		routing: {
			send: {
				type: 'query',
				property: 'sort_order',
			},
		},
		description: 'Order to sort by. By default, results are sorted in descending order.',
	}
];
