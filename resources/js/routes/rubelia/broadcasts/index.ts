import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::index
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/broadcasts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::index
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::index
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::index
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::index
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::index
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::index
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:29
 * @route '/broadcasts'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::store
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/broadcasts',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::store
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::store
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::store
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::store
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:37
 * @route '/broadcasts'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const broadcasts = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
}

export default broadcasts