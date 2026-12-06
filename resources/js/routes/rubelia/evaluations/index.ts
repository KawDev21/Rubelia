import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/evaluations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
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
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/evaluations',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const evaluations = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
}

export default evaluations