import Repository from "../../repository";

export default {
    Search: (payload) => Repository.post(`/api/WimMonitoring/Search`, payload),
    Dashboard: (payload) => Repository.post(`/api/WimMonitoring/Dashboard`, payload),
    Monitor: (payload) => Repository.post(`/api/WimMonitoring/Monitor`, payload),
    Report: (payload) => Repository.post(`/api/WimMonitoring/Report`, payload),
    History: (payload) => Repository.post(`/api/WimMonitoring/History`, payload),
    GetMore: (payload) => Repository.post(`/api/WimMonitoring/GetMore`, payload),
    GetByID: (payload) => Repository.post(`/api/WimMonitoring/GetByID`, payload),
    GetChart: (payload) => Repository.post(`/api/WimMonitoring/GetChart`, payload),
};
