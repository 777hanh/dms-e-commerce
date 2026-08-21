import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartLighting/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartLighting/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartLighting/MonitorByStationID`, payload),
    SetActionByStationID: (payload) => Repository.post(`/api/SmartLighting/SetActionByStationID`, payload),
    SetChangeMode: (payload) => Repository.post(`/api/SmartLighting/SetChangeMode`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartLighting/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartLighting/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartLighting/Report`, payload),
};
