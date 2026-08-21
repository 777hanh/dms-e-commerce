import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Regions/Get`, payload),
    GetByLevel: (payload) => Repository.post(`/api/Regions/GetByLevel`, payload),
    GetByParentID: (payload) => Repository.post(`/api/Regions/GetByParentID`, payload),
    GetActive: (payload) => Repository.post(`/api/Regions/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/Regions/GetById`, payload),
    Add: (payload) => Repository.post(`/api/Regions/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Regions/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Regions/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/Regions/ChangeStatus`, payload),
}