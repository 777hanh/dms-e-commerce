import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/NotifyTypes/Get`, payload),
    GetGroup: (payload) => Repository.post(`/api/NotifyTypes/GetGroup`, payload),
    EDIT: (payload) => Repository.post(`/api/NotifyTypes/EDIT`, payload),
    EDITGROUP: (payload) => Repository.post(`/api/NotifyTypes/EDITGROUP`, payload),
    GetByID: (payload) => Repository.post(`/api/NotifyTypes/GetByID`, payload),
};
