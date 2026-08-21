import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/EventAlerts/Get`, payload),
    GetByOID: (payload) => Repository.post(`/api/EventAlerts/GetByOID`, payload),
    Add: (payload) => Repository.post(`/api/EventAlerts/Add`, payload),
    Edit: (payload) => Repository.post(`/api/EventAlerts/Edit`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/EventAlerts/ChangeStatus`, payload),
    Delete: (payload) => Repository.post(`/api/EventAlerts/Delete`, payload),
};
