import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import transactions from './transactions'
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::index
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/finance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::index
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::index
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::index
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::index
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::index
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::index
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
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
* @see \App\Http\Controllers\Rubelia\FinanceController::verify
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
export const verify = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(args, options),
    method: 'post',
})

verify.definition = {
    methods: ["post"],
    url: '/finance/payments/{payment}/verify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::verify
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
verify.url = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { payment: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { payment: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    payment: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        payment: typeof args.payment === 'object'
                ? args.payment.id
                : args.payment,
                }

    return verify.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::verify
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
verify.post = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verify.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::verify
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
    const verifyForm = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: verify.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::verify
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
        verifyForm.post = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: verify.url(args, options),
            method: 'post',
        })
    
    verify.form = verifyForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCash
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
export const payCash = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payCash.url(options),
    method: 'post',
})

payCash.definition = {
    methods: ["post"],
    url: '/finance/pay-cash',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCash
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
payCash.url = (options?: RouteQueryOptions) => {
    return payCash.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCash
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
payCash.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payCash.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCash
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
    const payCashForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: payCash.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCash
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
        payCashForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: payCash.url(options),
            method: 'post',
        })
    
    payCash.form = payCashForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
export const generateBills = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateBills.url(options),
    method: 'post',
})

generateBills.definition = {
    methods: ["post"],
    url: '/finance/generate-bills',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
generateBills.url = (options?: RouteQueryOptions) => {
    return generateBills.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
generateBills.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateBills.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
    const generateBillsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: generateBills.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
        generateBillsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: generateBills.url(options),
            method: 'post',
        })
    
    generateBills.form = generateBillsForm
const finance = {
    index: Object.assign(index, index),
verify: Object.assign(verify, verify),
payCash: Object.assign(payCash, payCash),
generateBills: Object.assign(generateBills, generateBills),
transactions: Object.assign(transactions, transactions),
}

export default finance