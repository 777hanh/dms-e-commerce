import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Indicators/Get`, payload),
    GetById: (payload) => Repository.post(`/api/Indicators/GetById`, payload),
    Add: (payload) => Repository.post(`/api/Indicators/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Indicators/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Indicators/Delete`, payload),


    GetListIndicators: (payload) => Repository.post(`/api/Indicators/GetListIndicators`, payload),
    GetListIndicatorsByGeoCode: (payload) => Repository.post(`/api/Indicators/GetListIndicatorsByGeoCode`, payload),
    GetListIndicatorsActive: (payload) => Repository.post(`/api/Indicators/GetListIndicatorsActive`, payload),
    GetListIndicatorsById: (payload) => Repository.post(`/api/Indicators/GetListIndicatorsById`, payload),
    GetListIndicatorsActiveByGeoCode: (payload) => Repository.post(`/api/Indicators/GetListIndicatorsActiveByGeoCode`, payload),
    GetIndicatorsById: (payload) => Repository.post(`/api/Indicators/GetIndicatorsById`, payload),
    AddIndicators: (payload) => Repository.post(`/api/Indicators/AddIndicators`, payload),
    EditIndicators: (payload) => Repository.post(`/api/Indicators/EditIndicators`, payload),
    DeleteIndicators: (payload) => Repository.post(`/api/Indicators/DeleteIndicators`, payload),
    ChangeStatusIndicators: (payload) => Repository.post(`/api/Indicators/ChangeStatusIndicators`, payload),
    GetListIndicatorRanges: (payload) => Repository.post(`/api/Indicators/GetListIndicatorRanges`, payload),
    GetIndicatorRangesByID: (payload) => Repository.post(`/api/Indicators/GetIndicatorRangesByID`, payload),
    AddIndicatorRanges: (payload) => Repository.post(`/api/Indicators/AddIndicatorRanges`, payload),
    EditIndicatorRanges: (payload) => Repository.post(`/api/Indicators/EditIndicatorRanges`, payload),
    DeleteIndicatorRanges: (payload) => Repository.post(`/api/Indicators/DeleteIndicatorRanges`, payload),
}