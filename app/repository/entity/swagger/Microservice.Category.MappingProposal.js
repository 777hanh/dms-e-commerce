import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/MappingProposal/Get`, payload),
    GetById: (payload) => Repository.post(`/api/MappingProposal/GetById`, payload),
    Add: (payload) => Repository.post(`/api/MappingProposal/Add`, payload),
    Edit: (payload) => Repository.post(`/api/MappingProposal/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/MappingProposal/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/MappingProposal/Submit`, payload),

}