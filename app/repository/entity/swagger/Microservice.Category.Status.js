import Repository from "../../repository";

export default {
    GetListTreeStatus: (payload) => Repository.post(`/api/Status/GetListTreeStatus`, payload),
    Get: (payload) => Repository.post(`/api/Status/Get`, payload),
    Edit: (payload) => Repository.post(`/api/Status/Edit`, payload),
    Add: (payload) => Repository.post(`/api/Status/Add`, payload),
};
