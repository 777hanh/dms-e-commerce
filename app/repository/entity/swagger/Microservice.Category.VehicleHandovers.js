import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/VehicleHandovers/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/VehicleHandovers/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/VehicleHandovers/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/VehicleHandovers/Add`, payload),
    Edit: (payload) => Repository.post(`/api/VehicleHandovers/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/VehicleHandovers/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/VehicleHandovers/Submit`, payload),
    GetByVehicleID: (payload) => Repository.post(`/api/VehicleHandovers/GetByVehicleID`, payload),
    Confirm: (payload) => Repository.post(`/api/VehicleHandovers/Confirm`, payload),
    GetListVehicle: (payload) => Repository.post(`/api/VehicleHandovers/GetListVehicle`, payload),



}
