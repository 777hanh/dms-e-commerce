import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Contact/Get`, payload),
    GetById: (payload) => Repository.post(`/api/Contact/GetById`, payload),
    Add: (payload) => Repository.post(`/api/Contact/Add`, payload),
    Delete: (payload) => Repository.post(`/api/Contact/Delete`, payload),
    EditApproval: (payload) => Repository.post(`/api/Contact/EditApproval`, payload),
    EditSeen: (payload) => Repository.post(`/api/Contact/EditSeen`, payload),
}
