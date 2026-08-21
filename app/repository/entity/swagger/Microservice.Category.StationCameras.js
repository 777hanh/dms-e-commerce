import Repository from "../../repository";

export default {
    GetByStationID: (payload) => Repository.post(`/api/StationCameras/GetByStationID`, payload),
    GetByID: (payload) => Repository.post(`/api/StationCameras/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/StationCameras/Add`, payload),
    Edit: (payload) => Repository.post(`/api/StationCameras/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/StationCameras/Delete`, payload),
}