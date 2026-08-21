import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartHeight/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartHeight/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartHeight/MonitorByStationID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartHeight/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartHeight/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartHeight/Report`, payload),
};
