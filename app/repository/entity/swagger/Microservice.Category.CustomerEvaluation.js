import Repository from "../../repository";

export default {
    GetById: (payload) => Repository.postcancel(`/api/CustomerEvaluation/GetById`, payload),
    Get: (payload) => Repository.post(`/api/CustomerEvaluation/Get`, payload),
    Add: (payload) => Repository.post(`/api/CustomerEvaluation/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CustomerEvaluation/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CustomerEvaluation/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/CustomerEvaluation/Submit`, payload),
}