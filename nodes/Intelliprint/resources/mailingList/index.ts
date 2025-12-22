import type {INodeProperties} from 'n8n-workflow';
import {mailingListGetManyDescription} from './getMany';
import {mailingListGetDescription} from './get';
import {mailingListCreateDescription} from './create';
import {mailingListUpdateDescription} from './update';
import {mailingListDeleteDescription} from './delete';



export const mailingListDescription: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    noDataExpression: true,
    displayOptions: {
      show: {
        resource: ['mailingList']
      }
    },
    options: [
      {
        name: 'Create',
        value: 'create',
        action: 'Create a new mailing list',
        description: 'Create a new mailing list',
        routing: {
          request: {
            method: 'POST',
            url: '=/v1/mailing_lists',
          },
        },
      },
      {
        name: 'Delete',
        value: 'delete',
        action: 'Delete a mailing list',
        description: 'Delete a mailing list',
        routing: {
          request: {
            method: 'DELETE',
            url: '=/v1/mailing_lists/{{$parameter.mailingList}}',
          },
        },
      },
      {
        name: 'Get',
        value: 'get',
        action: 'Retrieve a mailing list',
        description: 'Get the data of a single mailing list',
        routing: {
          request: {
            method: 'GET',
            url: '=/v1/mailing_lists/{{$parameter.mailingList}}',
          },
        },
      },
      {
        name: 'Get Many',
        value: 'getMany',
        action: 'List mailing lists',
        description: 'List all mailing lists',
        routing: {
          request: {
            method: 'GET',
            url: '=/v1/mailing_lists',
          },
        },
      },
      {
        name: 'Update',
        value: 'update',
        action: 'Update a mailing list',
        description: 'Update a single mailing list',
        routing: {
          request: {
            method: 'POST',
            url: '=/v1/mailing_lists/{{$parameter.mailingList}}',
          },
        },
      },
    ],
    default: 'create'
  },
  ...mailingListGetManyDescription,
  ...mailingListGetDescription,
  ...mailingListCreateDescription,
  ...mailingListUpdateDescription,
  ...mailingListDeleteDescription,
];