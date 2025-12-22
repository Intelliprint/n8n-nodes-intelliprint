import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class IntelliprintApi implements ICredentialType {
	name = 'intelliprintApi';

	displayName = 'Intelliprint API';

	icon: Icon = {light: 'file:../icons/intelliprint.svg', dark: 'file:../icons/intelliprint.dark.svg' };

	documentationUrl = 'https://account.intelliprint.net/api_keys';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				authorization: '={{$credentials?.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.intelliprint.net',
			url: '/v1/backgrounds?limit=1',
			method: 'GET',
		},
	};
}
