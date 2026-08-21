import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Bus/Get`, payload),
    GetBusStopDetail: (payload) => Repository.post(`/api/Bus/GetBusStopDetail`, payload),
    GetBusVehicleCurrent: (payload) => Repository.post(`/api/Bus/GetBusVehicleCurrent`, payload),
    Dashboard: (payload) => Repository.post(`/api/Bus/Dashboard`, payload),
    DashboardDetail: (payload) => Repository.post(`/api/Bus/DashboardDetail`, payload),
    ViolateChart: (payload) => Repository.post(`/api/Bus/ViolateChart`, payload),
    ViolateChartByCompany: (payload) => Repository.post(`/api/Bus/ViolateChartByCompany`, payload),
}