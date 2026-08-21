import Repository from '../../repository';

export default {
	GetByID: (payload) => Repository.postcancel(`/api/PricePolicys/GetById`, payload),
	Get: (payload) => Repository.post(`/api/PricePolicys/Get`, payload),
	GetActive: (payload) => Repository.post(`/api/PricePolicys/GetActive`, payload),
	GetPricesBefore: (payload) => Repository.post(`/api/PricePolicys/GetPricesBefore`, payload),
	Add: (payload) => Repository.post(`/api/PricePolicys/Add`, payload),
	Edit: (payload) => Repository.post(`/api/PricePolicys/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/PricePolicys/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/PricePolicys/Submit`, payload),
};
