import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ContentComments/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ContentComments/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/ContentComments/GetById`, payload),
    Add: (payload) => Repository.post(`/api/ContentComments/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ContentComments/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ContentComments/Delete`, payload),
}