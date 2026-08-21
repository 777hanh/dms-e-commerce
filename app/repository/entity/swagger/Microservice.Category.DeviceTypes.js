import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DeviceTypes/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/DeviceTypes/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/DeviceTypes/GetById`, payload),
    Add: (payload) => Repository.post(`/api/DeviceTypes/Add`, payload),
    Edit: (payload) => Repository.post(`/api/DeviceTypes/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/DeviceTypes/Delete`, payload),
}