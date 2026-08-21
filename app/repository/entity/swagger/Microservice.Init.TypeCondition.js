import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ConditionTypes/Get`, payload),
    GetParam: (payload) => Repository.post(`/api/ConditionTypes/GetParam`, payload),
    GetActive: (payload) => Repository.post(`/api/ConditionTypes/GetActive`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/ConditionTypes/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ConditionTypes/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ConditionTypes/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ConditionTypes/Delete`, payload),
    
}