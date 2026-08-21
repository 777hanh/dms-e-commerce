import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartLed/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartLed/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartLed/MonitorByStationID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartLed/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartLed/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartLed/Report`, payload),
    SetActionSchedule: (payload) => Repository.post(`/api/SmartLed/SetActionSchedule`, payload),
};
