import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMailingListDelete = {
	operation: ['delete'],
	resource: ['mailingList'],
};

export const mailingListDeleteDescription: INodeProperties[] = [
	{
		displayName: 'Mailing List',
		name: 'mailingList',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the mailing list to delete',
		routing: {
			send: {
				type: 'query',
				property: 'id',
			},
		},
		displayOptions: {show: showOnlyForMailingListDelete},
	}
];