"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Intelliprint = void 0;
const n8n_workflow_1 = require("n8n-workflow");
const print_1 = require("./resources/print");
const mailingList_1 = require("./resources/mailingList");
class Intelliprint {
    constructor() {
        this.description = {
            displayName: 'Intelliprint',
            name: 'intelliprint',
            icon: { light: 'file:../../icons/intelliprint.svg', dark: 'file:../../icons/intelliprint.dark.svg' },
            group: ['input'],
            version: 1,
            subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
            description: 'Send letters and postcards with Intelliprint',
            defaults: {
                name: 'Intelliprint',
            },
            usableAsTool: true,
            inputs: [n8n_workflow_1.NodeConnectionTypes.Main],
            outputs: [n8n_workflow_1.NodeConnectionTypes.Main],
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
                ...print_1.printDescription,
                ...mailingList_1.mailingListDescription,
            ],
        };
    }
}
exports.Intelliprint = Intelliprint;
//# sourceMappingURL=Intelliprint.node.js.map