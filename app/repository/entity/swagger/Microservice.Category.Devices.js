import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Devices/Get`, payload),
    GetByGeoCode: (payload) => Repository.post(`/api/Devices/GetByGeoCode`, payload),
    GetActive: (payload) => Repository.post(`/api/Devices/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/Devices/GetById`, payload),
    Add: (payload) => Repository.post(`/api/Devices/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Devices/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Devices/Delete`, payload),
    EditStatus: (payload) => Repository.post(`/api/Devices/EditStatus`, payload),
    GetDeviceByStationID: (payload) => Repository.post(`/api/Devices/GetDeviceByStationID`, payload),
    GetDeviceNotYetSet: (payload) => Repository.post(`/api/Devices/GetDeviceNotYetSet`, payload),
    DeviceSetUp: (payload) => Repository.post(`/api/Devices/DeviceSetUp`, payload),
    DeviceRecall: (payload) => Repository.post(`/api/Devices/DeviceRecall`, payload),
}