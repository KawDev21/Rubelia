import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::edit
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:15
 * @route '/system-settings'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/system-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::edit
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:15
 * @route '/system-settings'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::edit
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:15
 * @route '/system-settings'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::edit
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:15
 * @route '/system-settings'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::edit
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:15
 * @route '/system-settings'
 */
    const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::edit
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:15
 * @route '/system-settings'
 */
        editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::edit
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:15
 * @route '/system-settings'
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
* @see \App\Http\Controllers\Rubelia\SystemSettingController::update
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:37
 * @route '/system-settings'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/system-settings',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::update
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:37
 * @route '/system-settings'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::update
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:37
 * @route '/system-settings'
 */
update.put = (options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::update
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:37
 * @route '/system-settings'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url({
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\SystemSettingController::update
 * @see app/Http/Controllers/Rubelia/SystemSettingController.php:37
 * @route '/system-settings'
 */
        updateForm.put = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const systemSettings = {
    edit: Object.assign(edit, edit),
update: Object.assign(update, update),
}

export default systemSettings