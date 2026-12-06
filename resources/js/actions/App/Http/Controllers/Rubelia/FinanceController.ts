import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::studentInvoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
export const studentInvoices = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: studentInvoices.url(options),
    method: 'get',
})

studentInvoices.definition = {
    methods: ["get","head"],
    url: '/student/invoices',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::studentInvoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
studentInvoices.url = (options?: RouteQueryOptions) => {
    return studentInvoices.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::studentInvoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
studentInvoices.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: studentInvoices.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::studentInvoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
studentInvoices.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: studentInvoices.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::studentInvoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
    const studentInvoicesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: studentInvoices.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::studentInvoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
        studentInvoicesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: studentInvoices.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::studentInvoices
 * @see app/Http/Controllers/Rubelia/FinanceController.php:26
 * @route '/student/invoices'
 */
        studentInvoicesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: studentInvoices.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    studentInvoices.form = studentInvoicesForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::submitTransferPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
export const submitTransferPayment = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitTransferPayment.url(options),
    method: 'post',
})

submitTransferPayment.definition = {
    methods: ["post"],
    url: '/student/payments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::submitTransferPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
submitTransferPayment.url = (options?: RouteQueryOptions) => {
    return submitTransferPayment.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::submitTransferPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
submitTransferPayment.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submitTransferPayment.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::submitTransferPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
    const submitTransferPaymentForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: submitTransferPayment.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::submitTransferPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:56
 * @route '/student/payments'
 */
        submitTransferPaymentForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: submitTransferPayment.url(options),
            method: 'post',
        })
    
    submitTransferPayment.form = submitTransferPaymentForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::staffIndex
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
export const staffIndex = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: staffIndex.url(options),
    method: 'get',
})

staffIndex.definition = {
    methods: ["get","head"],
    url: '/finance',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::staffIndex
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
staffIndex.url = (options?: RouteQueryOptions) => {
    return staffIndex.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::staffIndex
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
staffIndex.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: staffIndex.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::staffIndex
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
staffIndex.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: staffIndex.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::staffIndex
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
    const staffIndexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: staffIndex.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::staffIndex
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
        staffIndexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: staffIndex.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::staffIndex
 * @see app/Http/Controllers/Rubelia/FinanceController.php:106
 * @route '/finance'
 */
        staffIndexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: staffIndex.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    staffIndex.form = staffIndexForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::verifyPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
export const verifyPayment = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyPayment.url(args, options),
    method: 'post',
})

verifyPayment.definition = {
    methods: ["post"],
    url: '/finance/payments/{payment}/verify',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::verifyPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
verifyPayment.url = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return verifyPayment.definition.url
            .replace('{payment}', parsedArgs.payment.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::verifyPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
verifyPayment.post = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: verifyPayment.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::verifyPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
    const verifyPaymentForm = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: verifyPayment.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::verifyPayment
 * @see app/Http/Controllers/Rubelia/FinanceController.php:156
 * @route '/finance/payments/{payment}/verify'
 */
        verifyPaymentForm.post = (args: { payment: number | { id: number } } | [payment: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: verifyPayment.url(args, options),
            method: 'post',
        })
    
    verifyPayment.form = verifyPaymentForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCashDirect
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
export const payCashDirect = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payCashDirect.url(options),
    method: 'post',
})

payCashDirect.definition = {
    methods: ["post"],
    url: '/finance/pay-cash',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCashDirect
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
payCashDirect.url = (options?: RouteQueryOptions) => {
    return payCashDirect.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCashDirect
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
payCashDirect.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: payCashDirect.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCashDirect
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
    const payCashDirectForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: payCashDirect.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::payCashDirect
 * @see app/Http/Controllers/Rubelia/FinanceController.php:232
 * @route '/finance/pay-cash'
 */
        payCashDirectForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: payCashDirect.url(options),
            method: 'post',
        })
    
    payCashDirect.form = payCashDirectForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateMonthlyBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
export const generateMonthlyBills = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateMonthlyBills.url(options),
    method: 'post',
})

generateMonthlyBills.definition = {
    methods: ["post"],
    url: '/finance/generate-bills',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateMonthlyBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
generateMonthlyBills.url = (options?: RouteQueryOptions) => {
    return generateMonthlyBills.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateMonthlyBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
generateMonthlyBills.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: generateMonthlyBills.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateMonthlyBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
    const generateMonthlyBillsForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: generateMonthlyBills.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::generateMonthlyBills
 * @see app/Http/Controllers/Rubelia/FinanceController.php:297
 * @route '/finance/generate-bills'
 */
        generateMonthlyBillsForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: generateMonthlyBills.url(options),
            method: 'post',
        })
    
    generateMonthlyBills.form = generateMonthlyBillsForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::storeCashTransaction
 * @see app/Http/Controllers/Rubelia/FinanceController.php:312
 * @route '/finance/transactions'
 */
export const storeCashTransaction = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCashTransaction.url(options),
    method: 'post',
})

storeCashTransaction.definition = {
    methods: ["post"],
    url: '/finance/transactions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::storeCashTransaction
 * @see app/Http/Controllers/Rubelia/FinanceController.php:312
 * @route '/finance/transactions'
 */
storeCashTransaction.url = (options?: RouteQueryOptions) => {
    return storeCashTransaction.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::storeCashTransaction
 * @see app/Http/Controllers/Rubelia/FinanceController.php:312
 * @route '/finance/transactions'
 */
storeCashTransaction.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeCashTransaction.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::storeCashTransaction
 * @see app/Http/Controllers/Rubelia/FinanceController.php:312
 * @route '/finance/transactions'
 */
    const storeCashTransactionForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeCashTransaction.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::storeCashTransaction
 * @see app/Http/Controllers/Rubelia/FinanceController.php:312
 * @route '/finance/transactions'
 */
        storeCashTransactionForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeCashTransaction.url(options),
            method: 'post',
        })
    
    storeCashTransaction.form = storeCashTransactionForm
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::mentorPayroll
 * @see app/Http/Controllers/Rubelia/FinanceController.php:333
 * @route '/mentor-payroll'
 */
export const mentorPayroll = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorPayroll.url(options),
    method: 'get',
})

mentorPayroll.definition = {
    methods: ["get","head"],
    url: '/mentor-payroll',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::mentorPayroll
 * @see app/Http/Controllers/Rubelia/FinanceController.php:333
 * @route '/mentor-payroll'
 */
mentorPayroll.url = (options?: RouteQueryOptions) => {
    return mentorPayroll.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\FinanceController::mentorPayroll
 * @see app/Http/Controllers/Rubelia/FinanceController.php:333
 * @route '/mentor-payroll'
 */
mentorPayroll.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: mentorPayroll.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\FinanceController::mentorPayroll
 * @see app/Http/Controllers/Rubelia/FinanceController.php:333
 * @route '/mentor-payroll'
 */
mentorPayroll.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: mentorPayroll.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\FinanceController::mentorPayroll
 * @see app/Http/Controllers/Rubelia/FinanceController.php:333
 * @route '/mentor-payroll'
 */
    const mentorPayrollForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: mentorPayroll.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::mentorPayroll
 * @see app/Http/Controllers/Rubelia/FinanceController.php:333
 * @route '/mentor-payroll'
 */
        mentorPayrollForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorPayroll.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\FinanceController::mentorPayroll
 * @see app/Http/Controllers/Rubelia/FinanceController.php:333
 * @route '/mentor-payroll'
 */
        mentorPayrollForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: mentorPayroll.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    mentorPayroll.form = mentorPayrollForm
const FinanceController = { studentInvoices, submitTransferPayment, staffIndex, verifyPayment, payCashDirect, generateMonthlyBills, storeCashTransaction, mentorPayroll }

export default FinanceController