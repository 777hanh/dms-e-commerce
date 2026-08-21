import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartFire/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartFire/Monitor`, payload),
    MonitorByLocalID: (payload) => Repository.post(`/api/SmartFire/MonitorByLocalID`, payload),
    MonitorByZoneDetailID: (payload) => Repository.post(`/api/SmartFire/MonitorByZoneDetailID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartFire/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartFire/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartFire/Report`, payload),
};
