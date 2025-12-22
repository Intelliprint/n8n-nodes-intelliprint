"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printDescription = void 0;
const getMany_1 = require("./getMany");
const get_1 = require("./get");
const create_1 = require("./create");
const update_1 = require("./update");
const delete_1 = require("./delete");
exports.printDescription = [
    {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: {
            show: {
                resource: ['print']
            }
        },
        options: [
            {
                name: 'Create',
                value: 'create',
                action: 'Create a new print job',
                description: 'Create a new print job',
                routing: {
                    request: {
                        method: 'POST',
                        url: '=/v1/prints',
                    },
                },
            },
            {
                name: 'Delete',
                value: 'delete',
                action: 'Delete a print job',
                description: 'Cancel a confirmed print job, or delete an unconfirmed print job',
                routing: {
                    request: {
                        method: 'DELETE',
                        url: '=/v1/prints/{{$parameter.print}}',
                    },
                },
            },
            {
                name: 'Get',
                value: 'get',
                action: 'Retrieve a print job',
                description: 'Get the data of a single print job',
                routing: {
                    request: {
                        method: 'GET',
                        url: '=/v1/prints/{{$parameter.print}}',
                    },
                },
            },
            {
                name: 'Get Many',
                value: 'getMany',
                action: 'List print jobs',
                description: 'List all print jobs',
                routing: {
                    request: {
                        method: 'GET',
                        url: '=/v1/prints',
                    },
                },
            },
            {
                name: 'Update',
                value: 'update',
                action: 'Update a print job',
                description: 'Update a single print job',
                routing: {
                    request: {
                        method: 'POST',
                        url: '=/v1/prints/{{$parameter.print}}',
                    },
                },
            },
        ],
        default: 'create'
    },
    ...getMany_1.printGetManyDescription,
    ...get_1.printGetDescription,
    ...create_1.printCreateDescription,
    ...update_1.printUpdateDescription,
    ...delete_1.printDeleteDescription,
];
//# sourceMappingURL=index.js.map