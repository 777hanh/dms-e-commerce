import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/TreeDataCurrents/Get`, payload),
    GetVer2: (payload) => Repository.post(`/api/TreeDataCurrents/GetVer2`, payload),
    GetTreeCurrentDetailByID: (payload) => Repository.post(`/api/TreeDataCurrents/GetTreeCurrentDetailByID`, payload),
    Add: (payload) => Repository.post(`/api/TreeDataCurrents/Add`, payload),
    Edit: (payload) => Repository.post(`/api/TreeDataCurrents/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/TreeDataCurrents/Delete`, payload),
    GetByRouteID: (payload) => Repository.post(`/api/TreeDataCurrents/GetByRouteID`, payload),
    GetMapByID: (payload) => Repository.post(`/api/TreeDataCurrents/GetMapByID`, payload),
}
