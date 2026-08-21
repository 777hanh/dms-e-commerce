import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ScheduleOptions/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ScheduleOptions/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/ScheduleOptions/GetById`, payload),
    Add: (payload) => Repository.post(`/api/ScheduleOptions/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ScheduleOptions/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ScheduleOptions/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/ScheduleOptions/ChangeStatus`, payload),
    GChangeStatuset: (payload) => Repository.post(`/api/ScheduleOptions/ChangeStatus`, payload),
};
