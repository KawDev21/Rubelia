import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::izin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
export const izin = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: izin.url(options),
    method: 'get',
})

izin.definition = {
    methods: ["get","head"],
    url: '/mentor/izin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::izin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
izin.url = (options?: RouteQueryOptions) => {
    return izin.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::izin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
izin.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: izin.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::izin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
izin.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: izin.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::izin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
    const izinForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: izin.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::izin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
        izinForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: izin.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::izin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
        izinForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: izin.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    izin.form = izinForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::cuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
export const cuti = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cuti.url(options),
    method: 'get',
})

cuti.definition = {
    methods: ["get","head"],
    url: '/mentor/cuti',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::cuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
cuti.url = (options?: RouteQueryOptions) => {
    return cuti.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::cuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
cuti.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cuti.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::cuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
cuti.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cuti.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::cuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
    const cutiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cuti.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::cuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
        cutiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cuti.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::cuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
        cutiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cuti.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    cuti.form = cutiForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
export const reschedule = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reschedule.url(options),
    method: 'get',
})

reschedule.definition = {
    methods: ["get","head"],
    url: '/mentor/ganti-jadwal',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
reschedule.url = (options?: RouteQueryOptions) => {
    return reschedule.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
reschedule.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: reschedule.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
reschedule.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: reschedule.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
    const rescheduleForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: reschedule.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
        rescheduleForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reschedule.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
        rescheduleForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: reschedule.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    reschedule.form = rescheduleForm
const mentor = {
    izin: Object.assign(izin, izin),
cuti: Object.assign(cuti, cuti),
reschedule: Object.assign(reschedule, reschedule),
}

export default mentor