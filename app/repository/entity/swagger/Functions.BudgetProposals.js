import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/BudgetProposals/Get`, payload),
    GetByID: (payload) => Repository.post(`/api/BudgetProposals/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/BudgetProposals/Add`, payload),
    Edit: (payload) => Repository.post(`/api/BudgetProposals/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/BudgetProposals/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/BudgetProposals/Submit`, payload),
};
