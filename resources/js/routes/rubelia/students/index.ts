import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::index
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:28
 * @route '/students'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/students',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::index
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:28
 * @route '/students'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::index
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:28
 * @route '/students'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::index
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:28
 * @route '/students'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::index
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:28
 * @route '/students'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::index
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:28
 * @route '/students'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::index
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:28
 * @route '/students'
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
* @see \App\Http\Controllers\Rubelia\StudentManagementController::store
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:117
 * @route '/students'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/students',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::store
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:117
 * @route '/students'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::store
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:117
 * @route '/students'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::store
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:117
 * @route '/students'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::store
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:117
 * @route '/students'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::update
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:249
 * @route '/students/{student}'
 */
export const update = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/students/{student}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::update
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:249
 * @route '/students/{student}'
 */
update.url = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { student: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { student: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    student: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        student: typeof args.student === 'object'
                ? args.student.id
                : args.student,
                }

    return update.definition.url
            .replace('{student}', parsedArgs.student.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::update
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:249
 * @route '/students/{student}'
 */
update.put = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::update
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:249
 * @route '/students/{student}'
 */
    const updateForm = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::update
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:249
 * @route '/students/{student}'
 */
        updateForm.put = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::resetPassword
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:344
 * @route '/students/{student}/reset-password'
 */
export const resetPassword = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetPassword.url(args, options),
    method: 'post',
})

resetPassword.definition = {
    methods: ["post"],
    url: '/students/{student}/reset-password',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::resetPassword
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:344
 * @route '/students/{student}/reset-password'
 */
resetPassword.url = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { student: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { student: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    student: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        student: typeof args.student === 'object'
                ? args.student.id
                : args.student,
                }

    return resetPassword.definition.url
            .replace('{student}', parsedArgs.student.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::resetPassword
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:344
 * @route '/students/{student}/reset-password'
 */
resetPassword.post = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetPassword.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::resetPassword
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:344
 * @route '/students/{student}/reset-password'
 */
    const resetPasswordForm = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: resetPassword.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::resetPassword
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:344
 * @route '/students/{student}/reset-password'
 */
        resetPasswordForm.post = (args: { student: number | { id: number } } | [student: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: resetPassword.url(args, options),
            method: 'post',
        })
    
    resetPassword.form = resetPasswordForm
/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importTemplate
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:367
 * @route '/students/import-template'
 */
export const importTemplate = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: importTemplate.url(options),
    method: 'get',
})

importTemplate.definition = {
    methods: ["get","head"],
    url: '/students/import-template',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importTemplate
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:367
 * @route '/students/import-template'
 */
importTemplate.url = (options?: RouteQueryOptions) => {
    return importTemplate.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importTemplate
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:367
 * @route '/students/import-template'
 */
importTemplate.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: importTemplate.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importTemplate
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:367
 * @route '/students/import-template'
 */
importTemplate.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: importTemplate.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importTemplate
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:367
 * @route '/students/import-template'
 */
    const importTemplateForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: importTemplate.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importTemplate
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:367
 * @route '/students/import-template'
 */
        importTemplateForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: importTemplate.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importTemplate
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:367
 * @route '/students/import-template'
 */
        importTemplateForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: importTemplate.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    importTemplate.form = importTemplateForm
/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importMethod
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:378
 * @route '/students/import'
 */
export const importMethod = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(options),
    method: 'post',
})

importMethod.definition = {
    methods: ["post"],
    url: '/students/import',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importMethod
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:378
 * @route '/students/import'
 */
importMethod.url = (options?: RouteQueryOptions) => {
    return importMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importMethod
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:378
 * @route '/students/import'
 */
importMethod.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: importMethod.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importMethod
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:378
 * @route '/students/import'
 */
    const importMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: importMethod.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StudentManagementController::importMethod
 * @see app/Http/Controllers/Rubelia/StudentManagementController.php:378
 * @route '/students/import'
 */
        importMethodForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: importMethod.url(options),
            method: 'post',
        })
    
    importMethod.form = importMethodForm
const students = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
resetPassword: Object.assign(resetPassword, resetPassword),
importTemplate: Object.assign(importTemplate, importTemplate),
import: Object.assign(importMethod, importMethod),
}

export default students