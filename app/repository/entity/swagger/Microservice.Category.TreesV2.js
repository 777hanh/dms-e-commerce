import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/TreesV2/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/TreesV2/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/TreesV2/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/TreesV2/Add`, payload),
    Edit: (payload) => Repository.post(`/api/TreesV2/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/TreesV2/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/TreesV2/ChangeStatus`, payload),
    GetType: (payload) => Repository.post(`/api/TreesV2/GetType`, payload),
};
