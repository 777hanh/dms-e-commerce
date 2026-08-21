import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Vehicles/Get`, payload),
    GetByType: (payload) => Repository.post(`/api/Vehicles/GetByType `, payload),
    GetActive: (payload) => Repository.post(`/api/Vehicles/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/Vehicles/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Vehicles/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Vehicles/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Vehicles/Delete`, payload),
    GetDetails: (payload) => Repository.post(`/api/Vehicles/GetDetails`, payload),
    AddDetails: (payload) => Repository.post(`/api/Vehicles/AddDetails`, payload),
    UpdateExpired: (payload) => Repository.post(`/api/Vehicles/UpdateExpired`, payload),
    
}