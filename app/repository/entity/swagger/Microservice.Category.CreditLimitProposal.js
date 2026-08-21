import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CreditLimitProposal/Get`, payload),
    GetListCategories: (payload) => Repository.post(`/api/CreditLimitProposal/GetListCategories`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/CreditLimitProposal/GetById`, payload),
    GetSAPInfo: (payload) => Repository.postcancel(`/api/CreditLimitProposal/GetSAPInfo`, payload),
    Add: (payload) => Repository.post(`/api/CreditLimitProposal/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CreditLimitProposal/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CreditLimitProposal/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/CreditLimitProposal/Submit`, payload),
    Confirm: (payload) => Repository.post(`/api/CreditLimitProposal/Confirm`, payload),
}
