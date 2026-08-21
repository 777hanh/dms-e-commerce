import Repository from "../../repository";

export default {
    GetListProcess: (payload) => Repository.post(`/api/GeneralApprovals/GetListProcess`, payload),
    ApprovalList: (payload) => Repository.post(`/api/GeneralApprovals/ApprovalList`, payload),
    GetEntrys: (payload) => Repository.post(`/api/GeneralApprovals/GetEntrys`, payload),
    GetByOID: (payload) => Repository.postcancel(`/api/GeneralApprovals/GetByOID`, payload),
    UpdatePlanWorking: (payload) => Repository.post(`/api/GeneralApprovals/UpdatePlanWorking`, payload),
    UpdateFinal: (payload) => Repository.post(`/api/GeneralApprovals/UpdateFinal`, payload),
}