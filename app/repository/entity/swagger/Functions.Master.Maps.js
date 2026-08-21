import Repository from "../../repository";

export default {
    GetFilter_ByDataCode_V2: (payload) => Repository.post(`/api/MapsVer2/GetFilter_ByDataCode_V2`, payload),
    GetMapNow_ByDataCode_V2: (payload) => Repository.post(`/api/MapsVer2/GetMapNow_ByDataCode_V2`, payload),
};
