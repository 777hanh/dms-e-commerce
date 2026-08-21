import Repository from "../../repository";

export default {
    Dashboard: (payload) => Repository.post(`/api/WimSlowSpeedMonitoring/Dashboard`, payload),
    GetMonitor: (payload) => Repository.post(`/api/WimSlowSpeedMonitoring/GetMonitor`, payload),
    GetReport: (payload) => Repository.post(`/api/WimSlowSpeedMonitoring/GetReport`, payload),
};
