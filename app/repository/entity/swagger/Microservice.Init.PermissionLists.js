import Repository from "../../repository";

export default {
    GetListUsers: (payload) => Repository.post(`/api/PermissionLists/GetListUsers`, payload),
    GetListCustomers: (payload) => Repository.post(`/api/PermissionLists/GetListCustomers`, payload),
}