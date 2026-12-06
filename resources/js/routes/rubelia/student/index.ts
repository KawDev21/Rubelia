import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import payments from './payments'
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::invoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
export const invoices = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invoices.url(options),
    method: 'get',
})

invoices.definition = {
    methods: ["get","head"],
    url: '/student/invoices',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::invoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
invoices.url = (options?: RouteQueryOptions) => {
    return invoices.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::invoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
invoices.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: invoices.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::invoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
invoices.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: invoices.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::invoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
    const invoicesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: invoices.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::invoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
        invoicesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: invoices.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::invoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
        invoicesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: invoices.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    invoices.form = invoicesForm
const student = {
    invoices: Object.assign(invoices, invoices),
payments: Object.assign(payments, payments),
}

export default student