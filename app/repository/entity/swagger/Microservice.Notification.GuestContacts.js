import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/GuestContacts/Get`, payload),
    GetById: (payload) => Repository.post(`/api/GuestContacts/GetById`, payload),
    Add: (payload) => Repository.post(`/api/GuestContacts/Add`, payload),
    SendFeedback: (payload) => Repository.post(`/api/GuestContacts/SendFeedback`, payload),
}
