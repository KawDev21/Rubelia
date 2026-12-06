import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Settings\ProfileController::post
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
export const post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

post.definition = {
    methods: ["post"],
    url: '/settings/profile',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Settings\ProfileController::post
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
post.url = (options?: RouteQueryOptions) => {
    return post.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Settings\ProfileController::post
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
post.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: post.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Settings\ProfileController::post
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
    const postForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: post.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Settings\ProfileController::post
 * @see app/Http/Controllers/Settings/ProfileController.php:79
 * @route '/settings/profile'
 */
        postForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: post.url(options),
            method: 'post',
        })
    
    post.form = postForm
const update = {
    post: Object.assign(post, post),
}

export default update