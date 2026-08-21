import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/IndicatorWarningByStations/Get`, payload),
    GetById: (payload) => Repository.post(`/api/IndicatorWarningByStations/GetById`, payload),
    Add: (payload) => Repository.post(`/api/IndicatorWarningByStations/Add`, payload),
    Edit: (payload) => Repository.post(`/api/IndicatorWarningByStations/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/IndicatorWarningByStations/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/IndicatorWarningByStations/ChangeStatus`, payload),
    GetVer2: (payload) => Repository.post(`/api/IndicatorWarningByStations/GetVer2`, payload),
    ChangeStatusVer2: (payload) => Repository.post(`/api/IndicatorWarningByStations/ChangeStatusVer2`, payload),
    ChangePortControl: (payload) => Repository.post(`/api/IndicatorWarningByStations/ChangePortControl`, payload),
    GetByIndicatorCode: (payload) => Repository.post(`/api/IndicatorWarningByStations/GetByIndicatorCode`, payload),
    AquaGet: (payload) => Repository.post(`/api/IndicatorWarningByStations/AquaGet`, payload),
    AquaChangeStatus: (payload) => Repository.post(`/api/IndicatorWarningByStations/AquaChangeStatus`, payload),
    AquaGetByIndicatorCode: (payload) => Repository.post(`/api/IndicatorWarningByStations/AquaGetByIndicatorCode`, payload),
    EditVer2: (payload) => Repository.post(`/api/IndicatorWarningByStations/EditVer2`, payload),
}
