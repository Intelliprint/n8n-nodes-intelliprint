import type { INodeProperties } from 'n8n-workflow';

const showOnlyForMailingListGet = {
	operation: ['get'],
	resource: ['mailingList'],
};

export const mailingListGetDescription: INodeProperties[] = [
	{
		displayName: 'Mailing List',
		name: 'mailingList',
		type: 'string',
		required: true,
		default: '',
		description: 'The ID of the mailing list to get',
		routing: {
			send: {
				type: 'query',
				property: 'id',
			},
		},
		displayOptions: {show: showOnlyForMailingListGet},
	}
];