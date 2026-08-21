import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Indicators/Get`, payload),
    GetByGeoCode: (payload) => Repository.post(`/api/Indicators/GetByGeoCode`, payload),
    GetByStationIsSelect: (payload) => Repository.post(`/api/Indicators/GetByStationIsSelect`, payload),
    GetActive: (payload) => Repository.post(`/api/Indicators/GetActive`, payload),
    GetActiveByGeoCode: (payload) => Repository.post(`/api/Indicators/GetActiveByGeoCode`, payload),
    GetByStationID: (payload) => Repository.post(`/api/Indicators/GetByStationID`, payload),
    GetById: (payload) => Repository.post(`/api/Indicators/GetById`, payload),
    Add: (payload) => Repository.post(`/api/Indicators/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Indicators/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Indicators/Delete`, payload),
}
