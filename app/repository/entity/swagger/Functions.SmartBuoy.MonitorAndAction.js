import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartBuoy/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartBuoy/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartBuoy/MonitorByStationID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartBuoy/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartBuoy/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartBuoy/Report`, payload),
};
