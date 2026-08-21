import Repository from "../../repository";

export default {
    GetByStationID: (payload) => Repository.post(`/api/AlertsSetups/GetByStationID`, payload),
    GetActive: (payload) => Repository.post(`/api/AlertsSetups/GetActive`, payload),
    GetStationByGeoCode: (payload) => Repository.post(`/api/AlertsSetups/GetStationByGeoCode`, payload),
    GetByID: (payload) => Repository.post(`/api/AlertsSetups/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/AlertsSetups/Add`, payload),
    Edit: (payload) => Repository.post(`/api/AlertsSetups/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/AlertsSetups/Delete`, payload),
    GetIndicatorWaningByStationID: (payload) => Repository.post(`/api/AlertsSetups/GetIndicatorWaningByStationID`, payload),
    GetNodeIndicatorWarning: (payload) => Repository.post(`/api/AlertsSetups/GetNodeIndicatorWarning`, payload),
    EditNodeIndicatorWarning: (payload) => Repository.post(`/api/AlertsSetups/EditNodeIndicatorWarning`, payload),
    DeleteNodeIndicatorWarning: (payload) => Repository.post(`/api/AlertsSetups/DeleteNodeIndicatorWarning`, payload),
    EditStatusNodeIndicatorWarnings: (payload) => Repository.post(`/api/AlertsSetups/EditStatusNodeIndicatorWarning`, payload),
}
