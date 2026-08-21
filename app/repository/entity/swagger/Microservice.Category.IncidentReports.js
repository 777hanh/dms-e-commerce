import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DriverRequestIncidentReports/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/DriverRequestIncidentReports/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/DriverRequestIncidentReports/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/DriverRequestIncidentReports/Add`, payload),
    Edit: (payload) => Repository.post(`/api/DriverRequestIncidentReports/EditIncidentReport`, payload),
    Delete: (payload) => Repository.post(`/api/DriverRequestIncidentReports/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/DriverRequestIncidentReports/Submit`, payload),
    Confirm: (payload) => Repository.post(`/api/DriverRequestIncidentReports/Confirm`, payload),
    FinalConfirm: (payload) => Repository.post(`/api/DriverRequestIncidentReports/FinalConfirm`, payload),
    UpdateStatus: (payload) => Repository.post(`/api/DriverRequestIncidentReports/UpdateStatus`, payload),

}
