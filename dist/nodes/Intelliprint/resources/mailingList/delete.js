"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailingListDeleteDescription = void 0;
const showOnlyForMailingListDelete = {
    operation: ['delete'],
    resource: ['mailingList'],
};
exports.mailingListDeleteDescription = [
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
        displayOptions: { show: showOnlyForMailingListDelete },
    }
];
//# sourceMappingURL=delete.js.map