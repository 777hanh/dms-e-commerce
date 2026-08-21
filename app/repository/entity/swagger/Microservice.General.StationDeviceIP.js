import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/StationDeviceIP/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/StationDeviceIP/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/StationDeviceIP/GetById`, payload),
    Add: (payload) => Repository.post(`/api/StationDeviceIP/Add`, payload),
    Edit: (payload) => Repository.post(`/api/StationDeviceIP/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/StationDeviceIP/Delete`, payload),
};
