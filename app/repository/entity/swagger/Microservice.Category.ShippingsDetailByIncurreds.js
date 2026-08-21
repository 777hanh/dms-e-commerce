import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/Submit`, payload),
}
