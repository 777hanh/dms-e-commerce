import Repository from "../../repository";

export default {
    GetMapNow: (payload) => Repository.post(`/api/Map/GetMapNow`, payload),
    GetMapNow_ByDataCode_ByStationID: (payload) => Repository.post(`/api/Map/GetMapNow_ByDataCode_ByStationID`, payload),
}
