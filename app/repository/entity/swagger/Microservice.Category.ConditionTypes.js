import Repository from "../../repository";

export default {
    GetActive: (payload) => Repository.post(`/api/ConditionTypes/GetActive`, payload),
    Get: (payload) => Repository.post(`/api/ConditionTypes/Get`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/ConditionTypes/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ConditionTypes/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ConditionTypes/Edit`, payload),
    GetPrices: (payload) => Repository.post(`/api/ConditionTypes/GetPrices`, payload),
    GetUpdatePrices: (payload) => Repository.post(`/api/ConditionTypes/GetUpdatePrices`, payload),
    Delete: (payload) => Repository.post(`/api/ConditionTypes/Delete`, payload),
}
