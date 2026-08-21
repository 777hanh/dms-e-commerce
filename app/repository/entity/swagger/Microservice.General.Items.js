import Repository from "../../repository";

export default {
    GetByCustomer: (payload) => Repository.post(`/api/Items/GetByCustomer`, payload),
    GetByCustomerReturn: (payload) => Repository.post(`/api/Items/GetByCustomerReturn`, payload),
    Get: (payload) => Repository.post(`/api/Items/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/Items/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/Items/GetByID`, payload),
    Search: (payload) => Repository.post(`/api/Items/Search`, payload),
    GetByGoodTypeID: (payload) => Repository.post(`/api/Items/GetByGoodTypeID`, payload),
    Add: (payload) => Repository.post(`/api/Items/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Items/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Items/Delete`, payload),
};
