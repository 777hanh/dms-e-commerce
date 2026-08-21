import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/GuestComments/Get`, payload),
    GetByGeoCode: (payload) => Repository.post(`/api/GuestComments/GetByGeoCode`, payload),
    GetByOID: (payload) => Repository.post(`/api/GuestComments/GetByOID`, payload),
    GetById: (payload) => Repository.post(`/api/GuestComments/GetById`, payload),
    Add: (payload) => Repository.post(`/api/GuestComments/Add`, payload),
}