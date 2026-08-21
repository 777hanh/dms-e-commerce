import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DriverRequestFuelRefills/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/DriverRequestFuelRefills/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/DriverRequestFuelRefills/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/DriverRequestFuelRefills/Add`, payload),
    Edit: (payload) => Repository.post(`/api/DriverRequestFuelRefills/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/DriverRequestFuelRefills/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/DriverRequestFuelRefills/Submit`, payload),
    UpdateStatus: (payload) => Repository.post(`/api/DriverRequestFuelRefills/UpdateStatus`, payload),

}
