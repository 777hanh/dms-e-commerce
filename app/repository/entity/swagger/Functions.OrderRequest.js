import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/OrderRequests/Get`, payload),
    GetItem: (payload) => Repository.post(`/api/OrderRequests/GetItem`, payload),
    GetByID: (payload) => Repository.post(`/api/OrderRequests/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/OrderRequests/Add`, payload),
    Edit: (payload) => Repository.post(`/api/OrderRequests/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/OrderRequests/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/OrderRequests/Submit`, payload),
};
