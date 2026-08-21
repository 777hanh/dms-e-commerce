import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/TaskFuncs/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/TaskFuncs/GetActive`, payload),
    Dashboard: (payload) => Repository.post(`/api/TaskFuncs/Dashboard`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/TaskFuncs/GetByID`, payload),
    Approval: (payload) => Repository.post(`/api/TaskFuncs/Approval`, payload),
};
