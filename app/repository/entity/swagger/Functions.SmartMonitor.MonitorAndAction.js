import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartMonitor/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartMonitor/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartMonitor/MonitorByStationID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartMonitor/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartMonitor/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartMonitor/Report`, payload),
    SetChangeMode: (payload) => Repository.post(`/api/SmartMonitor/SetChangeMode`, payload),
    SetActionByStationID: (payload) => Repository.post(`/api/SmartMonitor/SetActionByStationID`, payload),
    ChartVolDetails: (payload) => Repository.post(`/api/SmartBuoy/ChartVolDetails`, payload),
};
