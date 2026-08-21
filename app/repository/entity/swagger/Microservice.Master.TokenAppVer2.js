import Repository from "../../repository";

export default {
    Add: (payload) => Repository.post(`/api/TokenAppVer2/Add`, payload),
    AddCustomer: (payload) => Repository.post(`/api/TokenAppVer2/AddCustomer`, payload),
    AddDriver: (payload) => Repository.post(`/api/TokenAppVer2/AddDriver`, payload),
    AddEmployer: (payload) => Repository.post(`/api/TokenAppVer2/AddEmployer`, payload),
    AddShipper: (payload) => Repository.post(`/api/TokenAppVer2/AddShipper`, payload),
    Delete: (payload) => Repository.post(`/api/TokenAppVer2/Delete`, payload),
    EditLanguage: (payload) => Repository.post(`/api/TokenAppVer2/EditLanguage`, payload),
}
