import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Stations/Get`, payload),
    GetWarningSetup: (payload) => Repository.post(`api/Stations/GetWarningSetup`, payload),
    GetActive: (payload) => Repository.post(`/api/Stations/GetActive`, payload),
    GetByRight: (payload) => Repository.post(`/api/Stations/GetByRight`, payload),
    GetByID: (payload) => Repository.post(`/api/Stations/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Stations/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Stations/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Stations/Delete`, payload),
    GetExport: (payload) => Repository.post(`/api/Stations/GetExport`, payload),
    GetByDataType: (payload) => Repository.post(`/api/Stations/GetByDataType`, payload),
    GetByGeoCode: (payload) => Repository.post(`/api/Stations/GetByGeoCode`, payload),
    StationRecall: (payload) => Repository.post(`/api/Stations/StationRecall`, payload),
    EditGPS: (payload) => Repository.post(`/api/Stations/EditGPS`, payload),
};
