import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/LightSchedules/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/LightSchedules/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/LightSchedules/GetById`, payload),
    Add: (payload) => Repository.post(`/api/LightSchedules/Add`, payload),
    Edit: (payload) => Repository.post(`/api/LightSchedules/Edit`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/LightSchedules/ChangeStatus`, payload),
    Delete: (payload) => Repository.post(`/api/LightSchedules/Delete`, payload),
};
