import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/OtherProposals/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/OtherProposals/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/OtherProposals/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/OtherProposals/Add`, payload),
    Edit: (payload) => Repository.post(`/api/OtherProposals/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/OtherProposals/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/OtherProposals/Submit`, payload),
};
