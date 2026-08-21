import Repository from "../../repository";

export default {
    GetSummary: (payload) => Repository.post(`/api/DigitizingTreeSummary/GetSummary`, payload),
    GetMapDetail: (payload) => Repository.post(`/api/DigitizingTreeSummary/GetMapDetail`, payload),
    GetListTree: (payload) => Repository.post(`/api/DigitizingTreeSummary/GetListTree`, payload),
    GetById: (payload) => Repository.post(`/api/DigitizingTreeSummary/GetById`, payload),
    GetMap: (payload) => Repository.post(`/api/DigitizingTreeSummary/GetMap`, payload),
    GetReport: (payload) => Repository.post(`/api/DigitizingTreeSummary/GetReport`, payload),
};
