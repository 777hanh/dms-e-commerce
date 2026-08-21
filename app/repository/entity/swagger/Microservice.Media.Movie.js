import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Movie/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/Movie/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/Movie/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Movie/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Movie/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Movie/Delete`, payload),
};
