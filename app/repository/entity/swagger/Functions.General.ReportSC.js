import Repository from "../../repository";

export default {
    ReportActivity: (payload) => Repository.post(`/api/ReportSC/ReportActivity`, payload),
    GetEntryReport: (payload) => Repository.post(`/api/ReportSC/GetEntryReport`, payload),
};