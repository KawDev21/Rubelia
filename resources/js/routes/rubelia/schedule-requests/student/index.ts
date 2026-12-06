import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/schedule-requests/student',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::store
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
export const review = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: review.url(args, options),
    method: 'post',
})

review.definition = {
    methods: ["post"],
    url: '/schedule-requests/student/{studentClassRequest}/review',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
review.url = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { studentClassRequest: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { studentClassRequest: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    studentClassRequest: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        studentClassRequest: typeof args.studentClassRequest === 'object'
                ? args.studentClassRequest.id
                : args.studentClassRequest,
                }

    return review.definition.url
            .replace('{studentClassRequest}', parsedArgs.studentClassRequest.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
review.post = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: review.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
    const reviewForm = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: review.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::review
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
        reviewForm.post = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: review.url(args, options),
            method: 'post',
        })
    
    review.form = reviewForm
const student = {
    store: Object.assign(store, store),
review: Object.assign(review, review),
}

export default student