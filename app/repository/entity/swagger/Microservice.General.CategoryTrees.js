import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CategoryGeneralTrees/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetActive`, payload),
    GetByCmpnID: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByCmpnID`, payload),
    GetByCmpn: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByCmpn`, payload),
    GetByID: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByID`, payload),
    GetByType: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByType`, payload),
    GetAll: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetAll`, payload),
    Add: (payload) => Repository.post(`/api/CategoryGeneralTrees/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CategoryGeneralTrees/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CategoryGeneralTrees/Delete`, payload),
    GetByParentID: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByParentID`, payload),
    GetByListID: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByListID`, payload),
    GetByListParentID: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByListParentID`, payload),
    GetByLevel: (payload) => Repository.post(`/api/CategoryGeneralTrees/GetByLevel`, payload)
};
