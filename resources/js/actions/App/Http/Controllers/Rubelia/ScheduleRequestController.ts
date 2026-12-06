import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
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
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorIzin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
export const mentorIzin = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorIzin.url(options),
    method: 'get',
})

mentorIzin.definition = {
    methods: ["get","head"],
    url: '/mentor/izin',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorIzin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
mentorIzin.url = (options?: RouteQueryOptions) => {
    return mentorIzin.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorIzin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
mentorIzin.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorIzin.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorIzin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
mentorIzin.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mentorIzin.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorIzin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
    const mentorIzinForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mentorIzin.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorIzin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
        mentorIzinForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorIzin.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorIzin
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:23
 * @route '/mentor/izin'
 */
        mentorIzinForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorIzin.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mentorIzin.form = mentorIzinForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorCuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
export const mentorCuti = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorCuti.url(options),
    method: 'get',
})

mentorCuti.definition = {
    methods: ["get","head"],
    url: '/mentor/cuti',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorCuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
mentorCuti.url = (options?: RouteQueryOptions) => {
    return mentorCuti.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorCuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
mentorCuti.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorCuti.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorCuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
mentorCuti.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mentorCuti.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorCuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
    const mentorCutiForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mentorCuti.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorCuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
        mentorCutiForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorCuti.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorCuti
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:28
 * @route '/mentor/cuti'
 */
        mentorCutiForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorCuti.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mentorCuti.form = mentorCutiForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorReschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
export const mentorReschedule = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorReschedule.url(options),
    method: 'get',
})

mentorReschedule.definition = {
    methods: ["get","head"],
    url: '/mentor/ganti-jadwal',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorReschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
mentorReschedule.url = (options?: RouteQueryOptions) => {
    return mentorReschedule.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorReschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
mentorReschedule.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorReschedule.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorReschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
mentorReschedule.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mentorReschedule.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorReschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
    const mentorRescheduleForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mentorReschedule.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorReschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
        mentorRescheduleForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorReschedule.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::mentorReschedule
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:33
 * @route '/mentor/ganti-jadwal'
 */
        mentorRescheduleForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorReschedule.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mentorReschedule.form = mentorRescheduleForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
export const storeStudentRequest = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeStudentRequest.url(options),
    method: 'post',
})

storeStudentRequest.definition = {
    methods: ["post"],
    url: '/schedule-requests/student',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
storeStudentRequest.url = (options?: RouteQueryOptions) => {
    return storeStudentRequest.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
storeStudentRequest.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeStudentRequest.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
    const storeStudentRequestForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeStudentRequest.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:182
 * @route '/schedule-requests/student'
 */
        storeStudentRequestForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeStudentRequest.url(options),
            method: 'post',
        })
    
    storeStudentRequest.form = storeStudentRequestForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
export const storeMentorRequest = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMentorRequest.url(options),
    method: 'post',
})

storeMentorRequest.definition = {
    methods: ["post"],
    url: '/schedule-requests/mentor',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
storeMentorRequest.url = (options?: RouteQueryOptions) => {
    return storeMentorRequest.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
storeMentorRequest.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMentorRequest.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
    const storeMentorRequestForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeMentorRequest.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::storeMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:295
 * @route '/schedule-requests/mentor'
 */
        storeMentorRequestForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeMentorRequest.url(options),
            method: 'post',
        })
    
    storeMentorRequest.form = storeMentorRequestForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
export const reviewStudentRequest = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reviewStudentRequest.url(args, options),
    method: 'post',
})

reviewStudentRequest.definition = {
    methods: ["post"],
    url: '/schedule-requests/student/{studentClassRequest}/review',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
reviewStudentRequest.url = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return reviewStudentRequest.definition.url
            .replace('{studentClassRequest}', parsedArgs.studentClassRequest.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
reviewStudentRequest.post = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reviewStudentRequest.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
    const reviewStudentRequestForm = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reviewStudentRequest.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewStudentRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:238
 * @route '/schedule-requests/student/{studentClassRequest}/review'
 */
        reviewStudentRequestForm.post = (args: { studentClassRequest: number | { id: number } } | [studentClassRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reviewStudentRequest.url(args, options),
            method: 'post',
        })
    
    reviewStudentRequest.form = reviewStudentRequestForm
/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
export const reviewMentorRequest = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reviewMentorRequest.url(args, options),
    method: 'post',
})

reviewMentorRequest.definition = {
    methods: ["post"],
    url: '/schedule-requests/mentor/{mentorLeaveRequest}/review',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
reviewMentorRequest.url = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return reviewMentorRequest.definition.url
            .replace('{mentorLeaveRequest}', parsedArgs.mentorLeaveRequest.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
reviewMentorRequest.post = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reviewMentorRequest.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
    const reviewMentorRequestForm = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reviewMentorRequest.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\ScheduleRequestController::reviewMentorRequest
 * @see app/Http/Controllers/Rubelia/ScheduleRequestController.php:386
 * @route '/schedule-requests/mentor/{mentorLeaveRequest}/review'
 */
        reviewMentorRequestForm.post = (args: { mentorLeaveRequest: number | { id: number } } | [mentorLeaveRequest: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reviewMentorRequest.url(args, options),
            method: 'post',
        })
    
    reviewMentorRequest.form = reviewMentorRequestForm
const ScheduleRequestController = { index, mentorIzin, mentorCuti, mentorReschedule, storeStudentRequest, storeMentorRequest, reviewStudentRequest, reviewMentorRequest }

export default ScheduleRequestController