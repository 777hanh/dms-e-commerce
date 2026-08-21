import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DataBegins/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/DataBegins/GetByID`, payload),
    Add : (payload) => Repository.post(`/api/DataBegins/Add`, payload),
    Edit : (payload) => Repository.post(`/api/DataBegins/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/DataBegins/Delete`, payload),
    Submit : (payload) => Repository.post(`/api/DataBegins/Submit`, payload)
};
