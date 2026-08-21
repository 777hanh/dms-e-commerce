import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/PromotionGiftExpansions/Get`, payload),
    GetByID: (payload) => Repository.post(`/api/PromotionGiftExpansions/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/PromotionGiftExpansions/Add`, payload),
    Edit: (payload) => Repository.post(`/api/PromotionGiftExpansions/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/PromotionGiftExpansions/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/PromotionGiftExpansions/Submit`, payload),
};
