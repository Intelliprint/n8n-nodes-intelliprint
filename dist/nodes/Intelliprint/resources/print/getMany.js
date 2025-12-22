"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printGetManyDescription = void 0;
const showOnlyForPrintGetMany = {
    operation: ['getMany'],
    resource: ['print'],
};
exports.printGetManyDescription = [
    {
        displayName: 'Limit',
        name: 'limit',
        type: 'number',
        displayOptions: {
            show: {
                ...showOnlyForPrintGetMany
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
                ...showOnlyForPrintGetMany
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
                ...showOnlyForPrintGetMany
            },
        },
        default: 'created',
        options: [
            {
                name: 'Confirmed At',
                value: 'confirmed_at',
            },
            {
                name: 'Cost After Tax',
                value: 'cost.after_tax',
            },
            {
                name: 'Cost Amount',
                value: 'cost.amount',
            },
            {
                name: 'Created',
                value: 'created',
            },
            {
                name: 'Letters Count',
                value: 'letters',
            },
            {
                name: 'Mail Date',
                value: 'mail_date',
            },
            {
                name: 'Pages Count',
                value: 'pages',
            },
            {
                name: 'Reference',
                value: 'reference',
            },
            {
                name: 'Returned Date',
                value: 'letters.returned.date',
            },
            {
                name: 'Sheets Count',
                value: 'sheets',
            },
            {
                name: 'Type',
                value: 'type',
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
                ...showOnlyForPrintGetMany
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
    },
    {
        displayName: 'Testmode',
        name: 'testmode',
        type: 'boolean',
        displayOptions: {
            show: {
                ...showOnlyForPrintGetMany
            },
        },
        typeOptions: {
            trueValue: 'true',
            falseValue: 'false',
        },
        default: false,
        routing: {
            send: {
                type: 'query',
                property: 'testmode',
            },
        },
        description: 'Whether to return testmode print jobs (True) or live print jobs (False)',
    },
    {
        displayName: 'Confirmed',
        name: 'confirmed',
        type: 'boolean',
        displayOptions: {
            show: {
                ...showOnlyForPrintGetMany
            },
        },
        typeOptions: {
            trueValue: 'true',
            falseValue: 'false',
        },
        default: false,
        routing: {
            send: {
                type: 'query',
                property: 'confirmed',
            },
        },
        description: 'Whether to return confirmed print jobs (True) or non-confirmed print jobs (False). By default, both kinds are returned.',
    },
    {
        displayName: 'Reference',
        name: 'reference',
        type: 'string',
        displayOptions: {
            show: {
                ...showOnlyForPrintGetMany
            },
        },
        typeOptions: {},
        default: '',
        routing: {
            send: {
                type: 'query',
                property: 'reference',
            },
        },
        description: 'Returns only print jobs with this reference (Must match exactly)',
    },
    {
        displayName: 'Type',
        name: 'type',
        type: 'options',
        displayOptions: {
            show: {
                ...showOnlyForPrintGetMany
            },
        },
        options: [
            {
                name: 'Letter',
                value: 'letter',
            },
            {
                name: 'Postcard',
                value: 'postcard',
            },
            {
                name: 'All',
                value: 'all',
                description: 'Returns all print jobs',
            },
        ],
        default: 'all',
        routing: {
            send: {
                type: 'query',
                property: 'type',
            },
        },
        description: 'Returns only print jobs of this type. By default, both types are returned.',
    }
];
//# sourceMappingURL=getMany.js.map