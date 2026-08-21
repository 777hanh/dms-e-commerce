import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ShipmentAllowances/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ShipmentAllowances/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/ShipmentAllowances/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ShipmentAllowances/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ShipmentAllowances/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ShipmentAllowances/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ShipmentAllowances/Submit`, payload),
}
