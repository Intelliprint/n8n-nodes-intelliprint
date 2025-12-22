import {NodeConnectionTypes, type INodeType, type INodeTypeDescription} from 'n8n-workflow';
import {printDescription} from './resources/print';
import {mailingListDescription} from './resources/mailingList';



export class Intelliprint implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Intelliprint',
		name: 'intelliprint',
		icon: {light: 'file:../../icons/intelliprint.svg', dark: 'file:../../icons/intelliprint.dark.svg'},
		group: ['input'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Send letters and postcards with Intelliprint',
		defaults: {
			name: 'Intelliprint',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'intelliprintApi',
				required: true,
				displayOptions: {
					show: {
						authentication: ['apiKey'],
					},
				},
			}
		],
		requestDefaults: {
			baseURL: 'https://api.intelliprint.net',
			//baseURL: 'https://webhook.site/eceb728a-9b26-464c-b509-11fb409b3423',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Authentication',
				name: 'authentication',
				type: 'options',
				options: [
					{
						name: 'API Key',
						value: 'apiKey',
					}
				],
				default: 'apiKey',
			},
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Print Job',
						value: 'print',
					},
					{
						name: 'Mailing List',
						value: 'mailingList',
					}
				],
				default: 'print',
			},
			...printDescription,
			...mailingListDescription,
		],
	};
}
