import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ExhibitionRegistrations/Get`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/ExhibitionRegistrations/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ExhibitionRegistrations/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ExhibitionRegistrations/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ExhibitionRegistrations/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ExhibitionRegistrations/Submit`, payload),
};
