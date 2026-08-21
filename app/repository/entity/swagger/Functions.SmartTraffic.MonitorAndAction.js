import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartTraffic/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartTraffic/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartTraffic/MonitorByStationID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartTraffic/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartTraffic/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartTraffic/Report`, payload),
    SetChangeMode: (payload) => Repository.post(`/api/SmartTraffic/SetChangeMode`, payload),
    SetActionByStationID: (payload) => Repository.post(`/api/SmartTraffic/SetActionByStationID`, payload),
};
