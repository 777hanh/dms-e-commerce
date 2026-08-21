import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/CompanyConfig/Get`, payload),
    GetByUserID: (payload) => Repository.post(`/api/CompanyConfig/GetByUserID`, payload),
    GetByID: (payload) => Repository.post(`/api/CompanyConfig/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/CompanyConfig/Add`, payload),
    Edit: (payload) => Repository.post(`/api/CompanyConfig/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/CompanyConfig/Delete`, payload),
}

