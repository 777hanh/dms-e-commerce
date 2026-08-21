import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/VehicleWimTypes/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/VehicleWimTypes/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/VehicleWimTypes/GetById`, payload),
    Add: (payload) => Repository.post(`/api/VehicleWimTypes/Add`, payload),
    Edit: (payload) => Repository.post(`/api/VehicleWimTypes/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/VehicleWimTypes/Delete`, payload)
}
