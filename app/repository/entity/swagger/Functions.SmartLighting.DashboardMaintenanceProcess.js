import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/Get`, payload),
  GetById: (payload) => Repository.post(`/api/DashboardMaintenanceProcess/GetById`, payload),
};

