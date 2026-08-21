import Repository from "../../repository";

export default {
    GetListCustomizeType: (payload) => Repository.post(`/api/customize-type-ver2/GetListCustomizeType`, payload),
    GetActive: (payload) => Repository.post(`/api/customize-type-ver2/GetActive`, payload),
    Add: (payload) => Repository.post(`/api/customize-type-ver2/Add`, payload),
    Edit: (payload) => Repository.post(`/api/customize-type-ver2/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/customize-type-ver2/Delete`, payload),
    AddRange: (payload) => Repository.post(`/api/customize-type-ver2/AddRange`, payload),
};
