import type { INodeProperties } from 'n8n-workflow';

const showOnlyForPrintDelete = {
	operation: ['delete'],
	resource: ['print'],
};

export const printDeleteDescription: INodeProperties[] = [
	{
		displayName: 'Print',
		name: 'print',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the print job to delete',
		routing: {
			send: {
				type: 'query',
				property: 'id',
			},
		},
		displayOptions: {show: showOnlyForPrintDelete},
	}
];