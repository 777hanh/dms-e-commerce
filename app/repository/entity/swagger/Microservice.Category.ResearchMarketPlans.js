import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ResearchMarketPlans/Get`, payload),
    GetByID: (payload) => Repository.post(`/api/ResearchMarketPlans/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ResearchMarketPlans/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ResearchMarketPlans/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ResearchMarketPlans/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ResearchMarketPlans/Submit`, payload),
}
