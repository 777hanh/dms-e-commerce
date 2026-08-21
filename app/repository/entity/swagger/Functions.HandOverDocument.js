import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/HandOverDocuments/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/HandOverDocuments/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/HandOverDocuments/GetByID`, payload),
    GetDocuments: (payload) => Repository.post(`/api/HandOverDocuments/GetDocuments`, payload),
    GetTrees: (payload) => Repository.post(`/api/HandOverDocuments/GetTrees`, payload),
    Add: (payload) => Repository.post(`/api/HandOverDocuments/Add`, payload),
    Edit: (payload) => Repository.post(`/api/HandOverDocuments/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/HandOverDocuments/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/HandOverDocuments/Submit`, payload),
}
