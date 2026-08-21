import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CustomerInformationExchanges/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/CustomerInformationExchanges/GetById`, payload),
    Add: (payload) => Repository.post(`/api/CustomerInformationExchanges/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CustomerInformationExchanges/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CustomerInformationExchanges/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/CustomerInformationExchanges/Submit`, payload),
};
