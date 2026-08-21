import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/BrandingPromotionQuotas/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/BrandingPromotionQuotas/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/BrandingPromotionQuotas/GetByID`, payload),
    GetDocuments: (payload) => Repository.post(`/api/BrandingPromotionQuotas/GetDocuments`, payload),
    Add: (payload) => Repository.post(`/api/BrandingPromotionQuotas/Add`, payload),
    Edit: (payload) => Repository.post(`/api/BrandingPromotionQuotas/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/BrandingPromotionQuotas/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/BrandingPromotionQuotas/Submit`, payload),
}
