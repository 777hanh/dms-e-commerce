import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ConditionKeys/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ConditionKeys/GetActive`, payload),
    GetParam: (payload) => Repository.post(`/api/ConditionKeys/GetParam`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/ConditionKeys/GetByID`, payload),
    GetConfigs: (payload) => Repository.postcancel(`/api/ConditionKeys/GetConfigs`, payload),
    Add: (payload) => Repository.post(`/api/ConditionKeys/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ConditionKeys/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ConditionKeys/Delete`, payload),
    
}