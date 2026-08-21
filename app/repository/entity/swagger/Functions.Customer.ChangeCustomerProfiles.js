import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ChangeCustomerProfiles/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/ChangeCustomerProfiles/GetById`, payload),
    Add: (payload) => Repository.post(`/api/ChangeCustomerProfiles/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ChangeCustomerProfiles/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ChangeCustomerProfiles/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ChangeCustomerProfiles/Submit`, payload),
};
