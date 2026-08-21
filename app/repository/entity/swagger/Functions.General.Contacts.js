import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/FuncContacts/Get`, payload),
    Dashboard_ALL: (payload) => Repository.post(`/api/FuncContacts/Dashboard_ALL`, payload),
    GetById: (payload) => Repository.post(`/api/FuncContacts/GetById`, payload),
    Add: (payload) => Repository.post(`/api/FuncContacts/Add`, payload),
    Edit: (payload) => Repository.post(`/api/FuncContacts/Edit`, payload),
    SendFeedBack: (payload) => Repository.post(`/api/FuncContacts/SendFeedBack`, payload),
    Del: (payload) => Repository.post(`/api/FuncContacts/Del`, payload),
    Dashboard: (payload) => Repository.post(`/api/FuncContacts/Dashboard`, payload),

};
