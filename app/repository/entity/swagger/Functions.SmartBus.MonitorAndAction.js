import Repository from "../../repository";

export default {
    GetMonitor: (payload) => Repository.post(`/api/SmartBusMonitoring/GetMonitor`, payload),
    GetDashboard: (payload) => Repository.post(`/api/SmartBusMonitoring/GetDashboard`, payload),
    GetReport: (payload) => Repository.post(`/api/SmartBusMonitoring/GetReport`, payload),
    GetByID: (payload) => Repository.post(`/api/SmartBusMonitoring/GetByID`, payload),
    GetChartDetail: (payload) => Repository.post(`/api/SmartBusMonitoring/GetChartDetail`, payload),
    GetMap: (payload) => Repository.post(`/api/SmartBusMonitoring/GetMap`, payload),
    GetMapDetail: (payload) => Repository.post(`/api/SmartBusMonitoring/GetMapDetail`, payload),
};
