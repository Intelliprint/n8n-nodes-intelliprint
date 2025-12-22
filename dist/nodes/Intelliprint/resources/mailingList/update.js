"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailingListUpdateDescription = void 0;
const showOnlyForMailingListUpdate = {
    operation: ['update'],
    resource: ['mailingList'],
};
exports.mailingListUpdateDescription = [
    {
        displayName: 'Name',
        name: 'name',
        type: 'string',
        default: '',
        description: 'The name of the mailing list',
        displayOptions: {
            show: {
                ...showOnlyForMailingListUpdate
            },
        },
        routing: {
            send: {
                type: 'body',
                property: 'name',
            },
        },
    },
    {
        displayName: 'Delete Old Recipients',
        name: 'delete_old_recipients',
        type: 'boolean',
        default: false,
        description: 'Whether to delete all the currently stored recipients from the mailing list',
        displayOptions: {
            show: {
                ...showOnlyForMailingListUpdate
            },
        },
        routing: {
            send: {
                type: 'body',
                property: 'delete_old_recipients',
            },
        },
    },
    {
        displayName: 'Recipients',
        name: 'recipients',
        type: 'collection',
        typeOptions: {
            multipleValues: true,
            multipleValueButtonText: 'Add Recipient',
        },
        displayOptions: {
            show: {
                ...showOnlyForMailingListUpdate
            },
        },
        default: [{ "address": { "name": "", "line": "", "postcode": "", "country": "GB" } }],
        options: [
            {
                displayName: 'Address',
                name: 'address',
                type: 'collection',
                default: {},
                options: [
                    {
                        displayName: 'Name',
                        name: 'name',
                        type: 'string',
                        default: '',
                        description: 'The name of the recipient',
                    },
                    {
                        displayName: 'Line',
                        name: 'line',
                        type: 'string',
                        default: '',
                        description: 'The complete address line for the recipient',
                    },
                    {
                        displayName: 'Postcode',
                        name: 'postcode',
                        type: 'string',
                        default: '',
                        description: 'The postal code of the address',
                    },
                    {
                        displayName: 'Country',
                        name: 'country',
                        type: 'string',
                        default: 'GB',
                        description: 'The country code of the address (ISO 3166-1 alpha-2, e.g., GB, US)',
                    },
                ],
            },
            {
                displayName: 'Variables',
                name: 'variables',
                type: 'json',
                default: '{}',
                description: 'Dynamic fields to tailor templates uniquely for each recipient (JSON object with key-value pairs)',
                typeOptions: {
                    alwaysOpenEditWindow: true,
                },
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'recipients',
                value: `={{$value.map((item) => ({ address: item.address || {}, variables: typeof item.variables === "string" ? JSON.parse(item.variables || "{}") : (item.variables || {}) }))}}`,
            },
        },
    }
];
//# sourceMappingURL=update.js.map