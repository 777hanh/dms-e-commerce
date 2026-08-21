import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/KESPriceStandards/Get`, payload),
    GetById: (payload) => Repository.post(`/api/KESPriceStandards/GetById`, payload),
    Add: (payload) => Repository.post(`/api/KESPriceStandards/Add`, payload),
    Edit: (payload) => Repository.post(`/api/KESPriceStandards/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/KESPriceStandards/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/KESPriceStandards/Submit`, payload),
    GetPricePolicy: (payload) => Repository.post(`/api/PricePolicy/Get`, payload),

}