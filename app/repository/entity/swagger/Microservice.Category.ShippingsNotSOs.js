import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ShippingNotSOs/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ShippingNotSOs/GetActive`, payload),
    GetAuto: (payload) => Repository.post(`/api/ShippingNotSOs/GetAuto`, payload),
    GetByID: (payload) => Repository.post(`/api/ShippingNotSOs/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ShippingNotSOs/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ShippingNotSOs/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ShippingNotSOs/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ShippingNotSOs/Submit`, payload),
    AddShippingsDetailsByIncurreds: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/Add`, payload),
    DeleteShippingsDetailsByIncurreds: (payload) => Repository.post(`/api/ShippingsDetailByIncurreds/Delete`, payload),


}
