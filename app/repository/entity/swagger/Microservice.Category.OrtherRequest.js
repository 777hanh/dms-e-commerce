import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DriverRequestOthers/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/DriverRequestOthers/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/DriverRequestOthers/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/DriverRequestOthers/Add`, payload),
    Edit: (payload) => Repository.post(`/api/DriverRequestOthers/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/DriverRequestOthers/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/DriverRequestOthers/Submit`, payload),
}
