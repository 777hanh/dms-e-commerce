import Repository from "../../repository";

export default {
    GetByID: (payload) => Repository.postcancel(`/api/PromotionPrograms/GetById`, payload),
    Get: (payload) => Repository.post(`/api/PromotionPrograms/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/PromotionPrograms/GetActive`, payload),
    Add: (payload) => Repository.post(`/api/PromotionPrograms/Add`, payload),
    Edit: (payload) => Repository.post(`/api/PromotionPrograms/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/PromotionPrograms/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/PromotionPrograms/Submit`, payload),
}
