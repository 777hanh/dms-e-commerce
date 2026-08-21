import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Posts/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/Posts/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/Posts/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Posts/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Posts/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Posts/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/Posts/Submit`, payload),

};
