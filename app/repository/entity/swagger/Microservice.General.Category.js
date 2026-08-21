import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CategoryGenerals/Get`, payload),
    GetCategoryGeneralsID: (payload) => Repository.post(`/api/CategoryGenerals/GetCategoryGeneralsID`, payload),
    GetActive: (payload) => Repository.post(`/api/CategoryGenerals/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/CategoryGenerals/GetByID`, payload),
    GetByGeoCode: (payload) => Repository.post(`/api/CategoryGenerals/GetByGeoCode`, payload),
    Add: (payload) => Repository.post(`/api/CategoryGenerals/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CategoryGenerals/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CategoryGenerals/Delete`, payload),
    GetWarehouseRight: (payload) => Repository.post(`/api/CategoryGenerals/GetWarehouseRight`, payload),
    GetCategoryGeneralsID: (payload) => Repository.post(`/api/CategoryGenerals/GetCategoryGeneralsID`, payload),
    GetByID2: (payload) => Repository.postcancel(`/api/CategoryGenerals/GetByID`, payload),
    GetByType: (payload) => Repository.post(`/api/CategoryGenerals/GetByType`, payload),
};
