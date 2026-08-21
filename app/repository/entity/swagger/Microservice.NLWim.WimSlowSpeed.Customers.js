import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CustomersWim/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/CustomersWim/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/CustomersWim/GetById`, payload),
    Add: (payload) => Repository.post(`/api/CustomersWim/Add`, payload),
    Add_Vehicle: (payload) => Repository.post(`/api/CustomersWim/Add_Vehicle`, payload),
    Edit_Vehicle: (payload) => Repository.post(`/api/CustomersWim/Edit_Vehicle`, payload),
    Edit: (payload) => Repository.post(`/api/CustomersWim/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CustomersWim/Delete`, payload) 
}
