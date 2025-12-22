"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printCreateDescription = void 0;
const showOnlyForPrintCreate = {
    operation: ['create'],
    resource: ['print'],
};
exports.printCreateDescription = [
    {
        displayName: 'Document Type',
        type: 'options',
        name: 'document_type',
        default: 'content_recipients',
        description: 'Select a method for creating the print document',
        displayOptions: {
            show: showOnlyForPrintCreate,
        },
        options: [
            {
                name: 'Content and a List of Recipients',
                value: 'content_recipients',
            },
            {
                name: 'Content and a Mailing List ID',
                value: 'content_mailing_list',
            },
            {
                name: 'File and a List of Recipients',
                value: 'file_recipients',
            },
            {
                name: 'File and a Mailing List ID',
                value: 'file_mailing_list',
            },
            {
                name: 'File with Pre-Inserted Addresses',
                value: 'file',
            },
            {
                name: 'Template and a List of Recipients',
                value: 'template_recipients',
            },
            {
                name: 'Template and a Mailing List ID',
                value: 'template_mailing_list',
            },
            {
                name: 'URL to a File and a List of Recipients',
                value: 'url_file_recipients',
            },
            {
                name: 'URL to a File and a Mailing List ID',
                value: 'url_file_mailing_list',
            },
            {
                name: 'URL to a File with Pre-Inserted Addresses',
                value: 'url_file',
            },
        ],
    },
    {
        displayName: 'Print Job Type',
        name: 'type',
        type: 'options',
        default: 'letter',
        required: true,
        description: 'The type of print job to create',
        displayOptions: {
            show: showOnlyForPrintCreate,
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
        ],
        routing: {
            send: {
                type: 'body',
                property: 'type',
            },
        },
    },
    {
        displayName: 'File Type',
        name: 'file_type',
        type: 'options',
        default: 'two_page_pdf_word_document',
        required: true,
        description: 'The file type to create the postcard from',
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'type': ['postcard'],
                'document_type': ['url_file_recipients', 'url_file_mailing_list', 'url_file'],
            },
        },
        options: [
            {
                name: 'Two-Page PDF/Word Document',
                value: 'two_page_pdf_word_document',
            },
            {
                name: 'Two Images',
                value: 'two_images',
            }
        ],
    },
    {
        displayName: 'General',
        name: 'general',
        type: 'collection',
        default: {
            type: 'letter',
            document_type: 'content_recipients',
            testmode: false,
            confirmed: false,
            reference: ''
        },
        displayOptions: {
            show: showOnlyForPrintCreate,
        },
        description: 'General settings',
        options: [
            {
                displayName: 'Test Mode',
                name: 'testmode',
                type: 'boolean',
                default: false,
                description: 'Whether to run the print job in test mode. Test mode print jobs are not charged for and are not actually sent out.',
                routing: {
                    send: {
                        type: 'body',
                        property: 'testmode',
                    },
                },
            },
            {
                displayName: 'Confirmed',
                name: 'confirmed',
                type: 'boolean',
                default: false,
                description: 'Whether to confirm the print job. Once confirmed, it will be submitted for printing and cannot be updated.',
                routing: {
                    send: {
                        type: 'body',
                        property: 'confirmed',
                    },
                },
            },
            {
                displayName: 'Reference',
                name: 'reference',
                type: 'string',
                default: '',
                description: 'A friendly description for the print job',
                routing: {
                    send: {
                        type: 'body',
                        property: 'reference',
                    },
                },
            },
        ]
    },
    {
        displayName: 'Document Content',
        name: 'contentCollection',
        type: 'collection',
        default: {
            content: '',
        },
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['content_recipients', 'content_mailing_list'],
            },
        },
        description: 'The content to use for the print job. This can be plain text or HTML-formatted content.',
        options: [
            {
                displayName: 'Content',
                name: 'content',
                type: 'string',
                default: '',
                description: 'The content to use for the print job. This can be plain text or HTML-formatted content.',
                routing: {
                    send: {
                        type: 'body',
                        property: 'content',
                    },
                },
            },
        ],
    },
    {
        displayName: 'Intelliprint Template',
        name: 'templateCollection',
        type: 'collection',
        default: {
            template: '',
        },
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['template_recipients', 'template_mailing_list'],
            },
        },
        description: 'The ID of an Intelliprint template to use for the print job',
        options: [
            {
                displayName: 'Intelliprint Template',
                name: 'template',
                type: 'string',
                default: '',
                description: 'The ID of an Intelliprint template to use for the print job',
                routing: {
                    send: {
                        type: 'body',
                        property: 'template',
                    },
                },
            },
        ],
    },
    {
        displayName: 'File',
        name: 'file',
        type: 'collection',
        default: {
            file_name: '',
            file_data: '',
        },
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['file_recipients', 'file_mailing_list', 'file'],
            },
            hide: {
                'file_type': ['two_images'],
            }
        },
        description: 'The file to use for the print job',
        options: [
            {
                displayName: 'File Name',
                name: 'file_name',
                type: 'string',
                default: '{{ $binary.data.fileName }}',
                description: 'The name of the file to print. You can only use one of the following: a template, the content field, or a file.',
                routing: {
                    send: {
                        type: 'body',
                        property: 'file.name',
                    },
                },
            },
            {
                displayName: 'File Binary Data',
                name: 'file_data',
                type: 'string',
                default: '{{ $binary.data.fileName }}',
                typeOptions: {
                    binaryDataProperty: true,
                    binaryData: true,
                },
                description: 'The content of the file to print. You can only use one of the following: a template, the content field, or a file.',
                routing: {
                    send: {
                        type: 'body',
                        property: 'file.content',
                    },
                },
            }
        ]
    },
    {
        displayName: 'URL to a File',
        name: 'url_file',
        type: 'collection',
        default: {
            url: ''
        },
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['url_file_recipients', 'url_file_mailing_list', 'url_file'],
            },
            hide: {
                'file_type': ['two_images'],
            }
        },
        description: 'The URL to the file to use for the print job',
        options: [
            {
                displayName: 'URL',
                name: 'url',
                type: 'string',
                default: '',
                description: 'The URL to the file to use for the print job',
                routing: {
                    send: {
                        type: 'body',
                        property: 'file.url',
                    },
                },
            }
        ]
    },
    {
        displayName: 'Images',
        name: 'images',
        type: 'collection',
        default: {
            front_image_url: '',
            back_image_url: '',
        },
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['url_file_recipients', 'url_file_mailing_list', 'url_file'],
                'type': ['postcard'],
                'file_type': ['two_images'],
            },
        },
        description: 'The images to use for the postcard print job',
        options: [
            {
                displayName: 'Front Image URL',
                name: 'front_image_url',
                type: 'string',
                default: '',
                description: 'The URL of the front image file',
                routing: {
                    send: {
                        type: 'body',
                        property: 'file.front_image',
                    },
                },
            },
            {
                displayName: 'Back Image URL',
                name: 'back_image_url',
                type: 'string',
                default: '',
                description: 'The URL of the back image file',
                routing: {
                    send: {
                        type: 'body',
                        property: 'file.back_image',
                    },
                },
            }
        ]
    },
    {
        displayName: 'Mailing List',
        name: 'mailingListCollection',
        type: 'collection',
        default: {
            mailing_list: '',
        },
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['content_mailing_list', 'file_mailing_list', 'template_mailing_list', 'url_file_mailing_list'],
            },
        },
        description: 'The ID of a mailing list to send the print job to',
        options: [
            {
                displayName: 'Mailing List',
                name: 'mailing_list',
                type: 'string',
                default: '',
                description: 'The ID of a mailing list to send the print job to',
                routing: {
                    send: {
                        type: 'body',
                        property: 'mailing_list',
                    },
                },
            }
        ],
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
                ...showOnlyForPrintCreate,
                'document_type': ['content_recipients', 'file_recipients', 'template_recipients', 'url_file_recipients'],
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
    },
    {
        displayName: 'Splitting',
        name: 'splitting',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['file', 'url_file'],
                'type': ['letter']
            },
        },
        description: 'The splitting settings, generally used for print jobs where a single file contains multiple letters with pre-inserted addresses within it',
        options: [
            {
                displayName: 'Method',
                name: 'method',
                type: 'options',
                default: 'none',
                description: 'The method to use to split the print job',
                options: [
                    {
                        name: 'None',
                        value: 'none',
                    },
                    {
                        name: 'Split on Phrase',
                        value: 'split_on_phrase',
                    },
                    {
                        name: 'Split on Pages',
                        value: 'split_on_pages',
                    },
                ],
            },
            {
                displayName: 'Phrase',
                name: 'phrase',
                type: 'string',
                default: '',
                description: 'The phrase to use to split the print job. Only used if method is "split_on_phrase".',
            },
            {
                displayName: 'Pages',
                name: 'pages',
                type: 'number',
                default: 0,
                description: 'The number of pages to split the print job into different letters at. Only used if method is "split_on_pages".',
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'splitting',
            },
        },
    },
    {
        displayName: 'Printing',
        name: 'printing',
        type: 'collection',
        default: {
            black_and_white: false,
            double_sided: 'no',
            premium_quality: false,
        },
        displayOptions: {
            show: showOnlyForPrintCreate,
        },
        description: 'The printing settings',
        options: [
            {
                displayName: 'Black and White',
                name: 'black_and_white',
                type: 'boolean',
                default: false,
                description: 'Whether to print the print job in black and white',
            },
            {
                displayName: 'Double Sided',
                name: 'double_sided',
                type: 'options',
                default: 'no',
                description: 'Whether to print the print job double sided',
                options: [
                    {
                        name: 'No',
                        value: 'no',
                    },
                    {
                        name: 'Yes',
                        value: 'yes',
                    },
                    {
                        name: 'Mixed',
                        value: 'mixed',
                    },
                ],
            },
            {
                displayName: 'Double Sided Specific Pages',
                name: 'double_sided_specific_pages',
                type: 'string',
                default: '',
                description: 'The specific page indexes to print double sided. Only used if double_sided is "mixed".',
            },
            {
                displayName: 'Matt Finish',
                name: 'matt_finish',
                type: 'boolean',
                default: false,
                description: 'Whether to print the print job with a matt finish. This is only available for postcards.',
            },
            {
                displayName: 'Premium Quality',
                name: 'premium_quality',
                type: 'boolean',
                default: false,
                description: 'Whether to print the print job in premium quality',
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'printing',
            },
        },
    },
    {
        displayName: 'Postage',
        name: 'postage',
        type: 'collection',
        default: {
            service: 'uk_second_class',
            ideal_envelope: '={{$parameter["type"] === "letter" ? "c5" : "postcard_a6"}}',
        },
        displayOptions: {
            show: showOnlyForPrintCreate,
        },
        description: 'The postage settings',
        options: [
            {
                displayName: 'Service',
                name: 'service',
                type: 'options',
                default: 'uk_second_class',
                description: 'The postage service to use for the print job',
                options: [
                    {
                        name: 'International',
                        value: 'international',
                    },
                    {
                        name: 'Tracked 24',
                        value: 'tracked_24',
                    },
                    {
                        name: 'Tracked 48',
                        value: 'tracked_48',
                    },
                    {
                        name: 'UK First Class',
                        value: 'uk_first_class',
                    },
                    {
                        name: 'UK First Class Signed For',
                        value: 'uk_first_class_signed_for',
                    },
                    {
                        name: 'UK Second Class',
                        value: 'uk_second_class',
                    },
                    {
                        name: 'UK Second Class Signed For',
                        value: 'uk_second_class_signed_for',
                    },
                    {
                        name: 'UK Special Delivery',
                        value: 'uk_special_delivery',
                    },
                    {
                        name: 'UK Special Delivery 9am',
                        value: 'uk_special_delivery_9am',
                    },
                ],
            },
            {
                displayName: 'Ideal Envelope',
                name: 'ideal_envelope',
                type: 'options',
                default: 'c5',
                description: 'The ideal envelope to use for the print job. Available values are "c4", "c5", "c4_plus", "a4_box" for letters, and "postcard_a6", "postcard_a5" or "postcard_a5_enveloped" for postcards.',
                options: [
                    {
                        name: 'A4 Box',
                        value: 'a4_box',
                    },
                    {
                        name: 'C4',
                        value: 'c4',
                    },
                    {
                        name: 'C4 Plus',
                        value: 'c4_plus',
                    },
                    {
                        name: 'C5',
                        value: 'c5',
                    },
                    {
                        name: 'Postcard A5',
                        value: 'postcard_a5',
                    },
                    {
                        name: 'Postcard A5 Enveloped',
                        value: 'postcard_a5_enveloped',
                    },
                    {
                        name: 'Postcard A6',
                        value: 'postcard_a6',
                    },
                ],
            },
            {
                displayName: 'Mail Date',
                name: 'mail_date',
                type: 'number',
                default: 0,
                description: 'Used to schedule the printing of the print job at a specific date in the future. This is a UNIX timestamp (day-adjusted).',
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'postage',
            },
        },
    },
    {
        displayName: 'Background',
        name: 'background',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'type': ['letter']
            },
        },
        description: 'The background settings (only available for letters)',
        options: [
            {
                displayName: 'First Page',
                name: 'first_page',
                type: 'string',
                default: '',
                description: 'A Background ID to apply on the first page of the print job. Usually a letterhead or logo.',
            },
            {
                displayName: 'Other Pages',
                name: 'other_pages',
                type: 'string',
                default: '',
                description: 'A Background ID to apply on the other pages of the print job. Usually a continuation design or logo.',
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'background',
            },
        },
    },
    {
        displayName: 'Extra Documents',
        name: 'extra_documents',
        type: 'collection',
        typeOptions: {
            multipleValues: true,
            multipleValueButtonText: 'Add Extra Document',
        },
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'type': ['letter']
            },
        },
        default: {},
        description: 'Any extra documents to include in the print job',
        options: [
            {
                displayName: 'Document',
                name: 'document',
                type: 'collection',
                default: {
                    name: '',
                    content: '',
                },
                description: 'The document to include in the print job',
                options: [
                    {
                        displayName: 'Name',
                        name: 'name',
                        type: 'string',
                        default: '',
                        description: 'The name of the document',
                    },
                    {
                        displayName: 'Content',
                        name: 'content',
                        type: 'string',
                        default: '',
                        typeOptions: {
                            binaryDataProperty: true,
                            binaryData: true,
                        },
                        description: 'The content of the document',
                    },
                ],
                routing: {
                    send: {
                        type: 'body',
                        property: 'extra_documents',
                    },
                },
            },
            {
                displayName: 'Apply Background',
                name: 'apply_background',
                type: 'boolean',
                default: false,
                description: 'Whether to apply the background.other_pages to the extra document',
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'extra_documents',
            },
        },
    },
    {
        displayName: 'Remove Letters',
        name: 'remove_letters',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['file_recipients', 'file_mailing_list', 'file', 'url_file_recipients', 'url_file_mailing_list', 'url_file'],
                'type': ['letter']
            },
        },
        description: 'Settings to aid in removing some letters from the entire split print job',
        options: [
            {
                displayName: 'With Phrase',
                name: 'with_phrase',
                type: 'string',
                default: '',
                description: 'If provided, any letter in which this phrase is present will be removed from the print job (Example: "EMAIL ONLY")',
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'remove_letters',
            },
        },
    },
    {
        displayName: 'Nudge',
        name: 'nudge',
        type: 'collection',
        default: {},
        displayOptions: {
            show: {
                ...showOnlyForPrintCreate,
                'document_type': ['file_recipients', 'file_mailing_list', 'file', 'url_file_recipients', 'url_file_mailing_list', 'url_file'],
                'type': ['letter']
            },
        },
        description: 'Settings to aid in nudging the address window to the right or left of the page',
        options: [
            {
                displayName: 'X',
                name: 'x',
                type: 'number',
                default: 0,
                description: 'In mm. The horizontal distance to nudge the address window to the right.',
            },
            {
                displayName: 'Y',
                name: 'y',
                type: 'number',
                default: 0,
                description: 'In mm. The vertical distance to nudge the address window down.',
            },
        ],
        routing: {
            send: {
                type: 'body',
                property: 'nudge',
            },
        },
    },
    {
        displayName: 'Misc.',
        name: 'misc',
        type: 'collection',
        default: {},
        displayOptions: {
            show: showOnlyForPrintCreate,
        },
        description: 'Miscellaneous settings',
        options: [
            {
                displayName: 'Confidential',
                name: 'confidential',
                type: 'boolean',
                default: false,
                description: 'Whether to print the print job as confidential',
                routing: {
                    send: {
                        type: 'body',
                        property: 'confidential',
                    },
                },
            },
            {
                displayName: 'Confirmation Email',
                name: 'confirmation_email',
                type: 'boolean',
                default: false,
                description: 'Whether to send a confirmation email to the account owner once the print job is confirmed',
                routing: {
                    send: {
                        type: 'body',
                        property: 'confirmation_email',
                    },
                },
            },
            {
                displayName: 'Metadata',
                name: 'metadata',
                type: 'json',
                default: '{}',
                description: 'An arbitrary object of any data you\'d like to associate with this print job for your own usage (Example: {custom_id: "abc", uploaded_by: "John Doe"})',
                typeOptions: {
                    alwaysOpenEditWindow: true,
                },
                routing: {
                    send: {
                        type: 'body',
                        property: 'metadata',
                        value: `={{typeof $value === "string" ? JSON.parse($value || "{}") : ($value || {})}}`,
                    },
                },
            },
        ],
    },
];
//# sourceMappingURL=create.js.map