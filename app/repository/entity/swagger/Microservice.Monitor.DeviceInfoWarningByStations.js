import Repository from "../../repository";
export default {
    Get: (payload) => Repository.post(`/api/DeviceInfoWarningByStations/Get`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/DeviceInfoWarningByStations/ChangeStatus`, payload),
    ChangePortControl: (payload) => Repository.post(`/api/DeviceInfoWarningByStations/ChangePortControl`, payload),
    GetByDeviceInfoCode: (payload) => Repository.post(`/api/DeviceInfoWarningByStations/GetByDeviceInfoCode`, payload),
    GetById: (payload) => Repository.post(`/api/DeviceInfoWarningByStations/GetById`, payload),
    Edit: (payload) => Repository.post(`/api/DeviceInfoWarningByStations/Edit`, payload),
    EditVer2: (payload) => Repository.post(`/api/DeviceInfoWarningByStations/EditVer2`, payload),
}