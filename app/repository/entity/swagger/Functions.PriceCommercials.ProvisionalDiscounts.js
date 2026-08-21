import Repository from '../../repository';

export default {
    Get: (payload) => Repository.post(`/api/ProvisionalDiscounts/Get`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/ProvisionalDiscounts/GetById`, payload),
    GetItems: (payload) => Repository.post(`/api/ProvisionalDiscounts/GetItems`, payload),
    GetDiscount: (payload) => Repository.post(`/api/ProvisionalDiscounts/GetDiscount`, payload),
    Add: (payload) => Repository.post(`/api/ProvisionalDiscounts/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ProvisionalDiscounts/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ProvisionalDiscounts/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ProvisionalDiscounts/Submit`, payload),
};
