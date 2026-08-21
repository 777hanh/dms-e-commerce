import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/PricingProcedures/Get`, payload),
    GetByID: (payload) => Repository.post(`/api/PricingProcedures/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/PricingProcedures/Add`, payload),
    Edit: (payload) => Repository.post(`/api/PricingProcedures/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/PricingProcedures/Delete`, payload),
    
}