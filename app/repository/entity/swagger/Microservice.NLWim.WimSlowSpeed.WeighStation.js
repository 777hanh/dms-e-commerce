import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/WeighStationNLWim/Get`, payload),
    Get_Mobile: (payload) => Repository.post(`/api/WeighStationNLWim/Get_Mobile`, payload),
    GetById: (payload) => Repository.post(`/api/WeighStationNLWim/GetById`, payload),
    GetById_Mobile: (payload) => Repository.post(`/api/WeighStationNLWim/GetById_Mobile`, payload),
    TakeWeight: (payload) => Repository.post(`/api/WeighStationNLWim/TakeWeight`, payload),
    TakePhoto: (payload) => Repository.post(`/api/WeighStationNLWim/TakePhoto`, payload),
    Add: (payload) => Repository.post(`/api/WeighStationNLWim/Add`, payload),
    Edit: (payload) => Repository.post(`/api/WeighStationNLWim/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/WeighStationNLWim/Delete`, payload),
    Get_Lane: (payload) => Repository.post(`/api/WeighStationNLWim/Get_Lane`, payload),
    GetWeight: (payload) => Repository.post(`/api/WeighStationNLWim/GetWeight`, payload),
    GetWeightNoVehicle: (payload) => Repository.post(`/api/WeighStationNLWim/GetWeightNoVehicle`, payload),
    GetPhoto: (payload) => Repository.post(`/api/WeighStationNLWim/GetPhoto`, payload),
}