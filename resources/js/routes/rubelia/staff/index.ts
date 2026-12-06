import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::index
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:17
 * @route '/staff-accounts'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/staff-accounts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::index
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:17
 * @route '/staff-accounts'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::index
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:17
 * @route '/staff-accounts'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::index
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:17
 * @route '/staff-accounts'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::index
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:17
 * @route '/staff-accounts'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::index
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:17
 * @route '/staff-accounts'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::index
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:17
 * @route '/staff-accounts'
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
* @see \App\Http\Controllers\Rubelia\StaffAccountController::store
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:54
 * @route '/staff-accounts'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/staff-accounts',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::store
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:54
 * @route '/staff-accounts'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::store
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:54
 * @route '/staff-accounts'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::store
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:54
 * @route '/staff-accounts'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::store
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:54
 * @route '/staff-accounts'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::update
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:101
 * @route '/staff-accounts/{user}'
 */
export const update = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/staff-accounts/{user}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::update
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:101
 * @route '/staff-accounts/{user}'
 */
update.url = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return update.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::update
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:101
 * @route '/staff-accounts/{user}'
 */
update.put = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::update
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:101
 * @route '/staff-accounts/{user}'
 */
    const updateForm = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::update
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:101
 * @route '/staff-accounts/{user}'
 */
        updateForm.put = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Rubelia\StaffAccountController::resetPassword
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:140
 * @route '/staff-accounts/{user}/reset-password'
 */
export const resetPassword = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetPassword.url(args, options),
    method: 'post',
})

resetPassword.definition = {
    methods: ["post"],
    url: '/staff-accounts/{user}/reset-password',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::resetPassword
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:140
 * @route '/staff-accounts/{user}/reset-password'
 */
resetPassword.url = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { user: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { user: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    user: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        user: typeof args.user === 'object'
                ? args.user.id
                : args.user,
                }

    return resetPassword.definition.url
            .replace('{user}', parsedArgs.user.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::resetPassword
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:140
 * @route '/staff-accounts/{user}/reset-password'
 */
resetPassword.post = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetPassword.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::resetPassword
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:140
 * @route '/staff-accounts/{user}/reset-password'
 */
    const resetPasswordForm = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: resetPassword.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\StaffAccountController::resetPassword
 * @see app/Http/Controllers/Rubelia/StaffAccountController.php:140
 * @route '/staff-accounts/{user}/reset-password'
 */
        resetPasswordForm.post = (args: { user: number | { id: number } } | [user: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: resetPassword.url(args, options),
            method: 'post',
        })
    
    resetPassword.form = resetPasswordForm
const staff = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
resetPassword: Object.assign(resetPassword, resetPassword),
}

export default staff