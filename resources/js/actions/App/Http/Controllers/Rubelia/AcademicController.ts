import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::gradesIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
export const gradesIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gradesIndex.url(options),
    method: 'get',
})

gradesIndex.definition = {
    methods: ["get","head"],
    url: '/grades',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::gradesIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
gradesIndex.url = (options?: RouteQueryOptions) => {
    return gradesIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::gradesIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
gradesIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: gradesIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::gradesIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
gradesIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: gradesIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::gradesIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
    const gradesIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: gradesIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::gradesIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
        gradesIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gradesIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::gradesIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:19
 * @route '/grades'
 */
        gradesIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: gradesIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    gradesIndex.form = gradesIndexForm
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
export const storeGrade = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeGrade.url(options),
    method: 'post',
})

storeGrade.definition = {
    methods: ["post"],
    url: '/grades',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
storeGrade.url = (options?: RouteQueryOptions) => {
    return storeGrade.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
storeGrade.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeGrade.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
    const storeGradeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeGrade.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:81
 * @route '/grades'
 */
        storeGradeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeGrade.url(options),
            method: 'post',
        })
    
    storeGrade.form = storeGradeForm
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroyGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
export const destroyGrade = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyGrade.url(args, options),
    method: 'delete',
})

destroyGrade.definition = {
    methods: ["delete"],
    url: '/grades/{studentGrade}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroyGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
destroyGrade.url = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { studentGrade: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { studentGrade: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    studentGrade: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        studentGrade: typeof args.studentGrade === 'object'
                ? args.studentGrade.id
                : args.studentGrade,
                }

    return destroyGrade.definition.url
            .replace('{studentGrade}', parsedArgs.studentGrade.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroyGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
destroyGrade.delete = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroyGrade.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroyGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
    const destroyGradeForm = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroyGrade.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::destroyGrade
 * @see app/Http/Controllers/Rubelia/AcademicController.php:106
 * @route '/grades/{studentGrade}'
 */
        destroyGradeForm.delete = (args: { studentGrade: number | { id: number } } | [studentGrade: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroyGrade.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroyGrade.form = destroyGradeForm
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::evaluationsIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
export const evaluationsIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: evaluationsIndex.url(options),
    method: 'get',
})

evaluationsIndex.definition = {
    methods: ["get","head"],
    url: '/evaluations',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::evaluationsIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
evaluationsIndex.url = (options?: RouteQueryOptions) => {
    return evaluationsIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::evaluationsIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
evaluationsIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: evaluationsIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::evaluationsIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
evaluationsIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: evaluationsIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::evaluationsIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
    const evaluationsIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: evaluationsIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::evaluationsIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
        evaluationsIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: evaluationsIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::evaluationsIndex
 * @see app/Http/Controllers/Rubelia/AcademicController.php:118
 * @route '/evaluations'
 */
        evaluationsIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: evaluationsIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    evaluationsIndex.form = evaluationsIndexForm
/**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeEvaluation
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
export const storeEvaluation = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeEvaluation.url(options),
    method: 'post',
})

storeEvaluation.definition = {
    methods: ["post"],
    url: '/evaluations',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeEvaluation
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
storeEvaluation.url = (options?: RouteQueryOptions) => {
    return storeEvaluation.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeEvaluation
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
storeEvaluation.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeEvaluation.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeEvaluation
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
    const storeEvaluationForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeEvaluation.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\AcademicController::storeEvaluation
 * @see app/Http/Controllers/Rubelia/AcademicController.php:174
 * @route '/evaluations'
 */
        storeEvaluationForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeEvaluation.url(options),
            method: 'post',
        })
    
    storeEvaluation.form = storeEvaluationForm
const AcademicController = { gradesIndex, storeGrade, destroyGrade, evaluationsIndex, storeEvaluation }

export default AcademicController