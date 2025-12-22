import type { INodeProperties } from 'n8n-workflow';

const showOnlyForPrintGet = {
	operation: ['get'],
	resource: ['print'],
};

export const printGetDescription: INodeProperties[] = [
	{
		displayName: 'Print',
		name: 'print',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the print job to get',
		routing: {
			send: {
				type: 'query',
				property: 'id',
			},
		},
		displayOptions: {show: showOnlyForPrintGet},
	}
];