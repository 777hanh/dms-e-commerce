import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/SmartRadio/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/SmartRadio/Monitor`, payload),
    MonitorByStationID: (payload) => Repository.post(`/api/SmartRadio/MonitorByStationID`, payload),
    ChartTotal: (payload) => Repository.post(`/api/SmartRadio/ChartTotal`, payload),
    ChartDetails: (payload) => Repository.post(`/api/SmartRadio/ChartDetails`, payload),
    Report: (payload) => Repository.post(`/api/SmartRadio/Report`, payload),
    SetChangeMode: (payload) => Repository.post(`/api/SmartRadio/SetChangeMode`, payload),
    SetActionSchedule: (payload) => Repository.post(`/api/SmartRadio/SetActionSchedule`, payload),
};
