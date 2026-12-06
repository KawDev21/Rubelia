import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/schedule-requests/mentor',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
export const review = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: review.url(args, options),
    method: 'post',
})

review.definition = {
    methods: ["post"],
    url: '/schedule-requests/mentor/{mentorLeaveRequest}/review',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
review.url = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { mentorLeaveRequest: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { mentorLeaveRequest: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    mentorLeaveRequest: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        mentorLeaveRequest: typeof args.mentorLeaveRequest === 'object'
                ? args.mentorLeaveRequest.id
                : args.mentorLeaveRequest,
                }

    return review.definition.url
            .replace('{mentorLeaveRequest}', parsedArgs.mentorLeaveRequest.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
review.post = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: review.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
    const reviewForm = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: review.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
        reviewForm.post = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: review.url(args, options),
            method: 'post',
        })
    
    review.form = reviewForm
const mentor = {
    store: Object.assign(store, store),
review: Object.assign(review, review),
}

export default mentor