import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ExhibitionEvaluations/Get`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/ExhibitionEvaluations/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ExhibitionEvaluations/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ExhibitionEvaluations/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ExhibitionEvaluations/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ExhibitionEvaluations/Submit`, payload),
};
