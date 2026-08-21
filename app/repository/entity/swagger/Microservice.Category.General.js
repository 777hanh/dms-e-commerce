import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CategoryGenerals/Get`, payload),
    GetByType: (payload) => Repository.post(`/api/CategoryGenerals/GetByType `, payload),
    GetActive: (payload) => Repository.post(`/api/CategoryGenerals/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/CategoryGenerals/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/CategoryGenerals/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CategoryGenerals/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CategoryGenerals/Delete`, payload),
    
}