import Repository from "../../repository";

export default {
    GetParam: (payload) => Repository.post(`/api/EventSystems/GetParam`, payload),
    GetParamByType: (payload) => Repository.post(`/api/EventSystems/GetParamByType`, payload),
    GetAction: (payload) => Repository.post(`/api/EventSystems/GetAction`, payload),
    Get: (payload) => Repository.post(`/api/EventSystems/Get`, payload),
    GetByID: (payload) => Repository.post(`/api/EventSystems/GetByID`, payload),
    GetActive: (payload) => Repository.post(`/api/EventSystems/GetActive`, payload),
    Add: (payload) => Repository.post(`/api/EventSystems/Add`, payload),
    Edit: (payload) => Repository.post(`/api/EventSystems/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/EventSystems/Delete`, payload),
};
