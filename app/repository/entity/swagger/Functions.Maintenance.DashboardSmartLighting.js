import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/Get`, payload),
  GetById: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/GetById`, payload),
  GetSummary: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/GetSummary`, payload),
  GetMonitor: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/GetMonitor`, payload),
  GetHistory: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/GetHistory`, payload),
  GetMonitorById: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/GetMonitorById`, payload),
};