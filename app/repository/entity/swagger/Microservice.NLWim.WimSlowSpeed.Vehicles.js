import Repository from "../../repository";

export default {
    GetByCustomer: (payload) => Repository.post(`/api/Vehicles/GetByCustomer`, payload),
    Add: (payload) => Repository.post(`/api/Vehicles/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Vehicles/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Vehicles/Delete`, payload),
    GetByID: (payload) => Repository.post(`/api/Vehicles/GetByID`, payload) 
}
