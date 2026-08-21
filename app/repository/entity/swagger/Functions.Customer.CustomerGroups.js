import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CustomerGroups/Get`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/CustomerGroups/GetByID`, payload),
    GetBYIDDetail: (payload) => Repository.postcancel(`/api/CustomerGroups/GetBYIDDetail`, payload),
    AddUserAndGroup: (payload) => Repository.post(`/api/CustomerGroups/AddUserAndGroup`, payload),
    EditUserAndGroup: (payload) => Repository.post(`/api/CustomerGroups/EditUserAndGroup`, payload),
    EditGroup: (payload) => Repository.post(`/api/CustomerGroups/EditGroup`, payload),
};
