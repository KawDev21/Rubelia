import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/grades',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::index
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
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
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/grades',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::store
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroy
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
export const destroy = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/grades/{studentGrade}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroy
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
destroy.url = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { studentGrade: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { studentGrade: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    studentGrade: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        studentGrade: typeof args.studentGrade === 'object'
                ? args.studentGrade.id
                : args.studentGrade,
                }

    return destroy.definition.url
            .replace('{studentGrade}', parsedArgs.studentGrade.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroy
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
destroy.delete = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroy
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
    const destroyForm = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroy
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
        destroyForm.delete = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const grades = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
destroy: Object.assign(destroy, destroy),
}

export default grades