"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printDeleteDescription = void 0;
const showOnlyForPrintDelete = {
    operation: ['delete'],
    resource: ['print'],
};
exports.printDeleteDescription = [
    {
        displayName: 'Print',
        name: 'print',
        type: 'string',
        required: true,
        default: '',
        description: 'The ID of the print job to delete',
        routing: {
            send: {
                type: 'query',
                property: 'id',
            },
        },
        displayOptions: { show: showOnlyForPrintDelete },
    }
];
//# sourceMappingURL=delete.js.map