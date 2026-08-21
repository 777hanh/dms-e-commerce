import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DisplayMaterials/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/DisplayMaterials/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/DisplayMaterials/Add`, payload),
    Edit: (payload) => Repository.post(`/api/DisplayMaterials/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/DisplayMaterials/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/DisplayMaterials/Submit`, payload),
    GetActive: (payload) => Repository.post(`/api/DisplayMaterials/GetActive`, payload),
    AddRequest: (payload) => Repository.post(`/api/DisplayMaterials/AddRequest`, payload),
    EditRequest: (payload) => Repository.post(`/api/DisplayMaterials/EditRequest`, payload),
    DelRequest: (payload) => Repository.post(`/api/DisplayMaterials/DelRequest`, payload),
    SubmitRequest: (payload) => Repository.post(`/api/DisplayMaterials/SubmitRequest`, payload),
    GetItemInProcess: (payload) => Repository.post(`/api/DisplayMaterials/GetItemInProcess`, payload),
    GETDetails: (payload) => Repository.postcancel(`/api/DisplayMaterials/GETDetails`, payload),

};
