import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Contracts/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/Contracts/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/Contracts/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Contracts/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Contracts/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Contracts/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/Contracts/Submit`, payload),
    GetItems: (payload) => Repository.post(`/api/Contracts/GetItems`, payload),
    Extend: (payload) => Repository.post(`/api/Contracts/Extend`, payload),
    Cancel: (payload) => Repository.post(`/api/Contracts/Cancel`, payload),
    CustomerSign: (payload) => Repository.post(`/api/Contracts/CustomerSign`, payload),
    EditPrices: (payload) => Repository.post(`/api/Contracts/EditPrices`, payload),

}
