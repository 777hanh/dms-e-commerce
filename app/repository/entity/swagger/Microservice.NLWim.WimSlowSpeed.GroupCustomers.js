import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/GroupWim/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/GroupWim/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/GroupWim/GetById`, payload),
    Add: (payload) => Repository.post(`/api/GroupWim/Add`, payload),
    Edit: (payload) => Repository.post(`/api/GroupWim/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/GroupWim/Delete`, payload)
}
