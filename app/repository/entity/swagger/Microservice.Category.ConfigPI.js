import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/PIConfigs/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/PIConfigs/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/PIConfigs/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/PIConfigs/Add`, payload),
    Edit: (payload) => Repository.post(`/api/PIConfigs/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/PIConfigs/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/PIConfigs/Submit`, payload),
}
