import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/MaintenanceReports/Get`, payload),
  GetAcceptByGeocode: (payload) => Repository.post(`/api/MaintenanceReports/GetAcceptByGeocode`, payload),
  GetByID: (payload) => Repository.post(`/api/MaintenanceReports/GetById`, payload),
  Add: (payload) => Repository.post(`/api/MaintenanceReports/Add`, payload),
  Delete: (payload) => Repository.post(`/api/MaintenanceReports/Delete`, payload),
  Accept: (payload) => Repository.post(`/api/MaintenanceReports/Accept`, payload),
  Reject: (payload) => Repository.post(`/api/MaintenanceReports/Reject`, payload),
};