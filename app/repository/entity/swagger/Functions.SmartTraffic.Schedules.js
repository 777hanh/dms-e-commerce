import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/TrafficSchedules/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/TrafficSchedules/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/TrafficSchedules/GetById`, payload),
    Add: (payload) => Repository.post(`/api/TrafficSchedules/Add`, payload),
    Edit: (payload) => Repository.post(`/api/TrafficSchedules/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/TrafficSchedules/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/TrafficSchedules/ChangeStatus`, payload),
};
