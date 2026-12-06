import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import student from './student'
import mentor from './mentor'
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::index
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:38
 * @route '/schedule-requests'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/schedule-requests',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::index
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:38
 * @route '/schedule-requests'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::index
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:38
 * @route '/schedule-requests'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::index
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:38
 * @route '/schedule-requests'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::index
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:38
 * @route '/schedule-requests'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::index
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:38
 * @route '/schedule-requests'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::index
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:38
 * @route '/schedule-requests'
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
const scheduleRequests = {
    index: Object.assign(index, index),
student: Object.assign(student, student),
mentor: Object.assign(mentor, mentor),
}

export default scheduleRequests