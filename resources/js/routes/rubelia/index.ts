import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import payments from './payments'
import classes from './classes'
import students from './students'
import scheduleRequests from './schedule-requests'
import mentor from './mentor'
import mentorAttendance from './mentor-attendance'
import attendance from './attendance'
import grades from './grades'
import evaluations from './evaluations'
import student from './student'
import finance from './finance'
import broadcasts from './broadcasts'
import staff from './staff'
import systemSettings from './system-settings'
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
export const exportReport = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportReport.url(args, options),
    method: 'get',
})

exportReport.definition = {
    methods: ["get","head"],
    url: '/exports/{type}/{format}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
exportReport.url = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    type: args[0],
                    format: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        type: args.type,
                                format: args.format,
                }

    return exportReport.definition.url
            .replace('{type}', parsedArgs.type.toString())
            .replace('{format}', parsedArgs.format.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
exportReport.get = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportReport.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
exportReport.head = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportReport.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
    const exportReportForm = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportReport.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
        exportReportForm.get = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportReport.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Rubelia\NotificationAndExportController::exportReport
 * @see app/Http/Controllers/Rubelia/NotificationAndExportController.php:124
 * @route '/exports/{type}/{format}'
 */
        exportReportForm.head = (args: { type: string | number, format: string | number } | [type: string | number, format: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportReport.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportReport.form = exportReportForm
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
const rubelia = {
    exportReport: Object.assign(exportReport, exportReport),
payments: Object.assign(payments, payments),
classes: Object.assign(classes, classes),
students: Object.assign(students, students),
scheduleRequests: Object.assign(scheduleRequests, scheduleRequests),
mentor: Object.assign(mentor, mentor),
mentorAttendance: Object.assign(mentorAttendance, mentorAttendance),
attendance: Object.assign(attendance, attendance),
grades: Object.assign(grades, grades),
evaluations: Object.assign(evaluations, evaluations),
student: Object.assign(student, student),
finance: Object.assign(finance, finance),
broadcasts: Object.assign(broadcasts, broadcasts),
staff: Object.assign(staff, staff),
mentorPayroll: Object.assign(mentorPayroll, mentorPayroll),
systemSettings: Object.assign(systemSettings, systemSettings),
}

export default rubelia