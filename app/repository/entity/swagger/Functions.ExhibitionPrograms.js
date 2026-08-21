import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Exhibitions/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/Exhibitions/GetActive`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/Exhibitions/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Exhibitions/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Exhibitions/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Exhibitions/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/Exhibitions/Submit`, payload),
    Close: (payload) => Repository.post(`/api/Exhibitions/Close`, payload),

};
