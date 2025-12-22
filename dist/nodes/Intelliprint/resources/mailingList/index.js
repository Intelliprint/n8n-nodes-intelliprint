"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailingListDescription = void 0;
const getMany_1 = require("./getMany");
const get_1 = require("./get");
const create_1 = require("./create");
const update_1 = require("./update");
const delete_1 = require("./delete");
exports.mailingListDescription = [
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
    ...getMany_1.mailingListGetManyDescription,
    ...get_1.mailingListGetDescription,
    ...create_1.mailingListCreateDescription,
    ...update_1.mailingListUpdateDescription,
    ...delete_1.mailingListDeleteDescription,
];
//# sourceMappingURL=index.js.map