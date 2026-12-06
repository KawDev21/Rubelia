import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::store
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/student/payments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::store
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::store
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::store
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::store
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const payments = {
    store: Object.assign(store, store),
}

export default payments