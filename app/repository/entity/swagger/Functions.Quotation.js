import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Quotation/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/Quotation/GetActive`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/Quotation/GetById`, payload),
    Add: (payload) => Repository.post(`/api/Quotation/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Quotation/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Quotation/Delete`, payload),
    GetItems: (payload) => Repository.post(`/api/Quotation/GetItems`, payload),
    EditPrice: (payload) => Repository.post(`/api/Quotation/EditPrice`, payload),
    Submit: (payload) => Repository.post(`/api/Quotation/Submit`, payload),
}