"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.IntelliprintApi = void 0;
class IntelliprintApi {
    constructor() {
        this.name = 'intelliprintApi';
        this.displayName = 'Intelliprint API';
        this.icon = { light: 'file:../icons/intelliprint.svg', dark: 'file:../icons/intelliprint.dark.svg' };
        this.documentationUrl = 'https://account.intelliprint.net/api_keys';
        this.properties = [
            {
                displayName: 'API Key',
                name: 'apiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
            },
        ];
        this.authenticate = {
            type: 'generic',
            properties: {
                headers: {
                    authorization: '={{$credentials?.apiKey}}',
                },
            },
        };
        this.test = {
            request: {
                baseURL: 'https://api.intelliprint.net',
                url: '/v1/backgrounds?limit=1',
                method: 'GET',
            },
        };
    }
}
exports.IntelliprintApi = IntelliprintApi;
//# sourceMappingURL=IntelliprintApi.credentials.js.map