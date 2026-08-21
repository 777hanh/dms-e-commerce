import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/PlanForUsers/Get`, payload),
    GetListProcess: (payload) => Repository.post(`/api/PlanForUsers/GetListProcess`, payload),
    GetById: (payload) => Repository.postcancel(`/api/PlanForUsers/GetById`, payload),
    AddPlan: (payload) => Repository.post(`/api/PlanForUsers/AddPlan`, payload),
    EditPlan: (payload) => Repository.post(`/api/PlanForUsers/EditPlan`, payload),
    AddDetail: (payload) => Repository.post(`/api/PlanForUsers/AddDetail`, payload),
    SubmitPlan: (payload) => Repository.post(`/api/PlanForUsers/SubmitPlan`, payload),
    ApprovalList: (payload) => Repository.post(`/api/PlanForUsers/ApprovalList`, payload),
    DeletePlan: (payload) => Repository.post(`/api/PlanForUsers/DeletePlan`, payload),
    DeleteSchedule: (payload) => Repository.post(`/api/PlanForUsers/DeleteSchedule`, payload),
    CalendarCheck: (payload) => Repository.post(`/api/PlanForUsers/CalendarCheck`, payload),
    GetListCustomers : (payload) => Repository.post(`/api/PlanForUsers/GetListCustomers`, payload),
}
