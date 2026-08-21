import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CustomerSalesAccesses/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/CustomerSalesAccesses/GetById`, payload),
    GetByTaxCode: (payload) => Repository.post(`/api/CustomerSalesAccesses/GetByTaxCode`, payload),
    Add: (payload) => Repository.post(`/api/CustomerSalesAccesses/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CustomerSalesAccesses/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CustomerSalesAccesses/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/CustomerSalesAccesses/Submit`, payload),
};
