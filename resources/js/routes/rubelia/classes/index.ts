import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::index
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:16
 * @route '/classes'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/classes',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::index
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:16
 * @route '/classes'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::index
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:16
 * @route '/classes'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::index
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:16
 * @route '/classes'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudyClassController::index
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:16
 * @route '/classes'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudyClassController::index
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:16
 * @route '/classes'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\StudyClassController::index
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:16
 * @route '/classes'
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
* @see \App\Http\Controllers\Rubelia\StudyClassController::store
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:63
 * @route '/classes'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/classes',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::store
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:63
 * @route '/classes'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::store
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:63
 * @route '/classes'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudyClassController::store
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:63
 * @route '/classes'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudyClassController::store
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:63
 * @route '/classes'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::update
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:88
 * @route '/classes/{studyClass}'
 */
export const update = (args: { studyClass: number | { id: number } } | [studyClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/classes/{studyClass}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::update
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:88
 * @route '/classes/{studyClass}'
 */
update.url = (args: { studyClass: number | { id: number } } | [studyClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { studyClass: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { studyClass: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    studyClass: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        studyClass: typeof args.studyClass === 'object'
                ? args.studyClass.id
                : args.studyClass,
                }

    return update.definition.url
            .replace('{studyClass}', parsedArgs.studyClass.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudyClassController::update
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:88
 * @route '/classes/{studyClass}'
 */
update.put = (args: { studyClass: number | { id: number } } | [studyClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudyClassController::update
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:88
 * @route '/classes/{studyClass}'
 */
    const updateForm = (args: { studyClass: number | { id: number } } | [studyClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudyClassController::update
 * @see app/Http/Controllers/Rubelia/StudyClassController.php:88
 * @route '/classes/{studyClass}'
 */
        updateForm.put = (args: { studyClass: number | { id: number } } | [studyClass: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const classes = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
}

export default classes