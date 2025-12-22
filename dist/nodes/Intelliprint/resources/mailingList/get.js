"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.mailingListGetDescription = void 0;
const showOnlyForMailingListGet = {
    operation: ['get'],
    resource: ['mailingList'],
};
exports.mailingListGetDescription = [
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
        displayOptions: { show: showOnlyForMailingListGet },
    }
];
//# sourceMappingURL=get.js.map