import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Settings\ProfileController::edit
 * @see app/Http/Controllers/Settings/ProfileController.php:22
 * @route '/settings/profile'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/settings/profile',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Settings\ProfileController::edit
 * @see app/Http/Controllers/Settings/ProfileController.php:22
 * @route '/settings/profile'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ProfileController::edit
 * @see app/Http/Controllers/Settings/ProfileController.php:22
 * @route '/settings/profile'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Settings\ProfileController::edit
 * @see app/Http/Controllers/Settings/ProfileController.php:22
 * @route '/settings/profile'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Settings\ProfileController::edit
 * @see app/Http/Controllers/Settings/ProfileController.php:22
 * @route '/settings/profile'
 */
    const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Settings\ProfileController::edit
 * @see app/Http/Controllers/Settings/ProfileController.php:22
 * @route '/settings/profile'
 */
        editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Settings\ProfileController::edit
 * @see app/Http/Controllers/Settings/ProfileController.php:22
 * @route '/settings/profile'
 */
        editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
const update30d287e9ef01b6cb3837f0f2a42f8c25 = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update30d287e9ef01b6cb3837f0f2a42f8c25.url(options),
    method: 'patch',
})

update30d287e9ef01b6cb3837f0f2a42f8c25.definition = {
    methods: ["patch"],
    url: '/settings/profile',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
update30d287e9ef01b6cb3837f0f2a42f8c25.url = (options?: RouteQueryOptions) => {
    return update30d287e9ef01b6cb3837f0f2a42f8c25.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
update30d287e9ef01b6cb3837f0f2a42f8c25.patch = (options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update30d287e9ef01b6cb3837f0f2a42f8c25.url(options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
    const update30d287e9ef01b6cb3837f0f2a42f8c25Form = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update30d287e9ef01b6cb3837f0f2a42f8c25.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
        update30d287e9ef01b6cb3837f0f2a42f8c25Form.patch = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update30d287e9ef01b6cb3837f0f2a42f8c25.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update30d287e9ef01b6cb3837f0f2a42f8c25.form = update30d287e9ef01b6cb3837f0f2a42f8c25Form
    /**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
const update0835f83c1694d1a7efa185f443e91d7a = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update0835f83c1694d1a7efa185f443e91d7a.url(options),
    method: 'post',
})

update0835f83c1694d1a7efa185f443e91d7a.definition = {
    methods: ["post"],
    url: '/settings/profile',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
update0835f83c1694d1a7efa185f443e91d7a.url = (options?: RouteQueryOptions) => {
    return update0835f83c1694d1a7efa185f443e91d7a.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
update0835f83c1694d1a7efa185f443e91d7a.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update0835f83c1694d1a7efa185f443e91d7a.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
    const update0835f83c1694d1a7efa185f443e91d7aForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update0835f83c1694d1a7efa185f443e91d7a.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Settings\ProfileController::update
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
        update0835f83c1694d1a7efa185f443e91d7aForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update0835f83c1694d1a7efa185f443e91d7a.url(options),
            method: 'post',
        })
    
    update0835f83c1694d1a7efa185f443e91d7a.form = update0835f83c1694d1a7efa185f443e91d7aForm

/**
* Multiple routes resolve to \App\Http\Controllers\Settings\ProfileController::update, so this export is a
* dictionary keyed by URI rather than a callable, with the verbs prefixed where two routes share a URI.
* Call a specific route with `update['<key>'](...)`, or import the route by name from your
* generated `routes/` directory.
*/
export const update = {
    'patch /settings/profile': update30d287e9ef01b6cb3837f0f2a42f8c25,
    'post /settings/profile': update0835f83c1694d1a7efa185f443e91d7a,
}

/**
* @see \App\Http\Controllers\Settings\ProfileController::destroy
 * @see app/Http/Controllers/Settings/ProfileController.php:190
 * @route '/settings/profile'
 */
export const destroy = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/settings/profile',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Settings\ProfileController::destroy
 * @see app/Http/Controllers/Settings/ProfileController.php:190
 * @route '/settings/profile'
 */
destroy.url = (options?: RouteQueryOptions) => {
    return destroy.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ProfileController::destroy
 * @see app/Http/Controllers/Settings/ProfileController.php:190
 * @route '/settings/profile'
 */
destroy.delete = (options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Settings\ProfileController::destroy
 * @see app/Http/Controllers/Settings/ProfileController.php:190
 * @route '/settings/profile'
 */
    const destroyForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Settings\ProfileController::destroy
 * @see app/Http/Controllers/Settings/ProfileController.php:190
 * @route '/settings/profile'
 */
        destroyForm.delete = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const ProfileController = { edit, update, destroy }

export default ProfileController