import Repository from "../../repository";

export default {
    GetParam: (payload) => Repository.post(`/api/ConditionKeys/GetParam`, payload),
    Get: (payload) => Repository.post(`/api/ConditionKeys/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ConditionKeys/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/ConditionKeys/GetByID`, payload),
    GetConfigs: (payload) => Repository.post(`/api/ConditionKeys/GetConfigs`, payload),
    Add: (payload) => Repository.post(`/api/ConditionKeys/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ConditionKeys/Edit`, payload),
}