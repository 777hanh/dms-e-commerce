import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/PromotionGiftPlans/Get`, payload),
    GetByID: (payload) => Repository.post(`/api/PromotionGiftPlans/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/PromotionGiftPlans/Add`, payload),
    Edit: (payload) => Repository.post(`/api/PromotionGiftPlans/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/PromotionGiftPlans/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/PromotionGiftPlans/Submit`, payload),
};
