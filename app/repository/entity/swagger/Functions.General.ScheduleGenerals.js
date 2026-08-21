import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/ScheduleGenerals/Get`, payload),
  GetById: (payload) => Repository.post(`/api/ScheduleGenerals/GetById`, payload),
  Add: (payload) => Repository.post(`/api/ScheduleGenerals/Add`, payload),
  Edit: (payload) => Repository.post(`/api/ScheduleGenerals/Edit`, payload),
  Delete: (payload) => Repository.post(`/api/ScheduleGenerals/Delete`, payload),
  ChangeStatus: (payload) => Repository.post(`/api/ScheduleGenerals/ChangeStatus`, payload),
};