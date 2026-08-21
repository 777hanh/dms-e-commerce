import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/PromotionGifts/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/PromotionGifts/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/PromotionGifts/Add`, payload),
    Edit: (payload) => Repository.post(`/api/PromotionGifts/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/PromotionGifts/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/PromotionGifts/Submit`, payload),
    GetActive: (payload) => Repository.post(`/api/PromotionGifts/GetActive`, payload),
    Confirm: (payload) => Repository.post(`/api/PromotionGifts/Confirm`, payload),
    GetByIDDetails: (payload) => Repository.postcancel(`/api/PromotionGifts/GetByIDDetails`, payload),
    GetListCustomers: (payload) => Repository.post(`/api/PromotionGifts/GetListCustomers`, payload),
};
