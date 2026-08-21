import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/BusDrivers/Get`, payload),
    GetNoVehicle: (payload) => Repository.post(`/api/BusDrivers/GetNoVehicle`, payload),
    GetActive: (payload) => Repository.post(`/api/BusDrivers/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/BusDrivers/GetById`, payload),
    Add: (payload) => Repository.post(`/api/BusDrivers/Add`, payload),
    Edit: (payload) => Repository.post(`/api/BusDrivers/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/BusDrivers/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/BusDrivers/ChangeStatus`, payload),
}