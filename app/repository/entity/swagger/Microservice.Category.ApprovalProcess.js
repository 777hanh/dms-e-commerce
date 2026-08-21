import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ApprovalProcess/Get`, payload),
    // GetById: (payload) => Repository.post(`/api/ApprovalProcess/GetById`, payload),
    GetById: (payload) => Repository.postcancel(`/api/ApprovalProcess/GetById`, payload),
    GetByIdApproval: (payload) => Repository.post(`/api/ApprovalProcess/GetById`, payload),
    Add: (payload) => Repository.post(`/api/ApprovalProcess/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ApprovalProcess/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ApprovalProcess/Delete`, payload),
    AddDetail: (payload) => Repository.post(`/api/ApprovalProcess/AddDetail`, payload),
    EditDetail: (payload) => Repository.post(`/api/ApprovalProcess/EditDetail`, payload),
    Copy: (payload) => Repository.post(`/api/ApprovalProcess/Copy`, payload),
}