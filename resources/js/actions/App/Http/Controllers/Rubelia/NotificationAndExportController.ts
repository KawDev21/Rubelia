import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::storePushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:63
 * @route '/push-subscriptions'
 */
export const storePushSubscription = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePushSubscription.url(options),
    method: 'post',
})

storePushSubscription.definition = {
    methods: ["post"],
    url: '/push-subscriptions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::storePushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:63
 * @route '/push-subscriptions'
 */
storePushSubscription.url = (options?: RouteQueryOptions) => {
    return storePushSubscription.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::storePushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:63
 * @route '/push-subscriptions'
 */
storePushSubscription.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storePushSubscription.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::storePushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:63
 * @route '/push-subscriptions'
 */
    const storePushSubscriptionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storePushSubscription.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::storePushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:63
 * @route '/push-subscriptions'
 */
        storePushSubscriptionForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storePushSubscription.url(options),
            method: 'post',
        })
    
    storePushSubscription.form = storePushSubscriptionForm
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::destroyPushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:90
 * @route '/push-subscriptions'
 */
export const destroyPushSubscription = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPushSubscription.url(options),
    method: 'delete',
})

destroyPushSubscription.definition = {
    methods: ["delete"],
    url: '/push-subscriptions',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::destroyPushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:90
 * @route '/push-subscriptions'
 */
destroyPushSubscription.url = (options?: RouteQueryOptions) => {
    return destroyPushSubscription.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::destroyPushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:90
 * @route '/push-subscriptions'
 */
destroyPushSubscription.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyPushSubscription.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::destroyPushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:90
 * @route '/push-subscriptions'
 */
    const destroyPushSubscriptionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyPushSubscription.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::destroyPushSubscription
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:90
 * @route '/push-subscriptions'
 */
        destroyPushSubscriptionForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyPushSubscription.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyPushSubscription.form = destroyPushSubscriptionForm
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
export const exportReport = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportReport.url(args, options),
    method: 'get',
})

exportReport.definition = {
    methods: ["get","head"],
    url: '/exports/{type}/{format}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
exportReport.url = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    type: args[0],
                    format: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        type: args.type,
                                format: args.format,
                }

    return exportReport.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace('{format}', parsedArgs.format.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
exportReport.get = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportReport.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
exportReport.head = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportReport.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
    const exportReportForm = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportReport.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
        exportReportForm.get = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportReport.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
        exportReportForm.head = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportReport.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportReport.form = exportReportForm
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::paymentReceiptPdf
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:103
 * @route '/payments/{payment}/receipt'
 */
export const paymentReceiptPdf = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentReceiptPdf.url(args, options),
    method: 'get',
})

paymentReceiptPdf.definition = {
    methods: ["get","head"],
    url: '/payments/{payment}/receipt',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::paymentReceiptPdf
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:103
 * @route '/payments/{payment}/receipt'
 */
paymentReceiptPdf.url = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { payment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    payment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        payment: typeof args.payment === 'object'
                ? args.payment.id
                : args.payment,
                }

    return paymentReceiptPdf.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::paymentReceiptPdf
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:103
 * @route '/payments/{payment}/receipt'
 */
paymentReceiptPdf.get = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: paymentReceiptPdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::paymentReceiptPdf
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:103
 * @route '/payments/{payment}/receipt'
 */
paymentReceiptPdf.head = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: paymentReceiptPdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::paymentReceiptPdf
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:103
 * @route '/payments/{payment}/receipt'
 */
    const paymentReceiptPdfForm = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: paymentReceiptPdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::paymentReceiptPdf
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:103
 * @route '/payments/{payment}/receipt'
 */
        paymentReceiptPdfForm.get = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: paymentReceiptPdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::paymentReceiptPdf
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:103
 * @route '/payments/{payment}/receipt'
 */
        paymentReceiptPdfForm.head = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: paymentReceiptPdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    paymentReceiptPdf.form = paymentReceiptPdfForm
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::broadcastsIndex
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
export const broadcastsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: broadcastsIndex.url(options),
    method: 'get',
})

broadcastsIndex.definition = {
    methods: ["get","head"],
    url: '/broadcasts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::broadcastsIndex
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
broadcastsIndex.url = (options?: RouteQueryOptions) => {
    return broadcastsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::broadcastsIndex
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
broadcastsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: broadcastsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::broadcastsIndex
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
broadcastsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: broadcastsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::broadcastsIndex
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
    const broadcastsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: broadcastsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::broadcastsIndex
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
        broadcastsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: broadcastsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::broadcastsIndex
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
        broadcastsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: broadcastsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    broadcastsIndex.form = broadcastsIndexForm
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::sendBroadcast
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
export const sendBroadcast = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendBroadcast.url(options),
    method: 'post',
})

sendBroadcast.definition = {
    methods: ["post"],
    url: '/broadcasts',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::sendBroadcast
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
sendBroadcast.url = (options?: RouteQueryOptions) => {
    return sendBroadcast.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::sendBroadcast
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
sendBroadcast.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: sendBroadcast.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::sendBroadcast
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
    const sendBroadcastForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: sendBroadcast.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::sendBroadcast
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
        sendBroadcastForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: sendBroadcast.url(options),
            method: 'post',
        })
    
    sendBroadcast.form = sendBroadcastForm
const NotificationAndExportController = { storePushSubscription, destroyPushSubscription, exportReport, paymentReceiptPdf, broadcastsIndex, sendBroadcast }

export default NotificationAndExportController