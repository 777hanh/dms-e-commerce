import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ResearchMarkets/Get`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/ResearchMarkets/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ResearchMarkets/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ResearchMarkets/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ResearchMarkets/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ResearchMarkets/Submit`, payload),
    GetActive: (payload) => Repository.post(`/api/ResearchMarkets/GetActive`, payload),
    GetChartData: (payload) => Repository.post(`/api/ResearchMarkets/GetChartData`, payload),
    GetQuestions: (payload) => Repository.post(`/api/ResearchMarkets/GetQuestions`, payload),
    SaveAnswer: (payload) => Repository.post(`/api/ResearchMarkets/SaveAnswer`, payload),
};
