import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CustomerProfileChanges/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/CustomerProfileChanges/GetById`, payload),
    Add: (payload) => Repository.post(`/api/CustomerProfileChanges/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CustomerProfileChanges/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CustomerProfileChanges/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/CustomerProfileChanges/Submit`, payload),
};
