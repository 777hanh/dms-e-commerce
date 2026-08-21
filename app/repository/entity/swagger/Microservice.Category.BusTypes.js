import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/BusTypes/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/BusTypes/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/BusTypes/GetById`, payload),
    Add: (payload) => Repository.post(`/api/BusTypes/Add`, payload),
    Edit: (payload) => Repository.post(`/api/BusTypes/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/BusTypes/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/BusTypes/ChangeStatus`, payload),
}