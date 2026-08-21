import Repository from "../../repository";

export default {
    GetMonitor: (payload) => Repository.post(`/api/VehicleMaintenances/GetMonitor`, payload),
    Get: (payload) => Repository.post(`/api/VehicleMaintenances/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/VehicleMaintenances/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/VehicleMaintenances/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/VehicleMaintenances/Add`, payload),
    Edit: (payload) => Repository.post(`/api/VehicleMaintenances/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/VehicleMaintenances/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/VehicleMaintenances/Submit`, payload),
}
