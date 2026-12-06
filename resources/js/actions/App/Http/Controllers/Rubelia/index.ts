import DashboardController from './DashboardController'
import NotificationAndExportController from './NotificationAndExportController'
import StudyClassController from './StudyClassController'
import StudentManagementController from './StudentManagementController'
import ScheduleRequestController from './ScheduleRequestController'
import MentorAttendanceController from './MentorAttendanceController'
import AttendanceSessionController from './AttendanceSessionController'
import AcademicController from './AcademicController'
import FinanceController from './FinanceController'
import StaffAccountController from './StaffAccountController'
import SystemSettingController from './SystemSettingController'
const Rubelia = {
    DashboardController: Object.assign(DashboardController, DashboardController),
NotificationAndExportController: Object.assign(NotificationAndExportController, NotificationAndExportController),
StudyClassController: Object.assign(StudyClassController, StudyClassController),
StudentManagementController: Object.assign(StudentManagementController, StudentManagementController),
ScheduleRequestController: Object.assign(ScheduleRequestController, ScheduleRequestController),
MentorAttendanceController: Object.assign(MentorAttendanceController, MentorAttendanceController),
AttendanceSessionController: Object.assign(AttendanceSessionController, AttendanceSessionController),
AcademicController: Object.assign(AcademicController, AcademicController),
FinanceController: Object.assign(FinanceController, FinanceController),
StaffAccountController: Object.assign(StaffAccountController, StaffAccountController),
SystemSettingController: Object.assign(SystemSettingController, SystemSettingController),
}

export default Rubelia