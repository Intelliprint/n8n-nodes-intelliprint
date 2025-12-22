"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printGetDescription = void 0;
const showOnlyForPrintGet = {
    operation: ['get'],
    resource: ['print'],
};
exports.printGetDescription = [
    {
        displayName: 'Print',
        name: 'print',
        type: 'string',
        required: true,
        default: '',
        description: 'The ID of the print job to get',
        routing: {
            send: {
                type: 'query',
                property: 'id',
            },
        },
        displayOptions: { show: showOnlyForPrintGet },
    }
];
//# sourceMappingURL=get.js.map