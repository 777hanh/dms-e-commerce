import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/PriceShippings/Get`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/PriceShippings/GetById`, payload),
	GetActive: (payload) => Repository.post(`/api/PriceShippings/GetActive`, payload),
	Add: (payload) => Repository.post(`/api/PriceShippings/Add`, payload),
	Edit: (payload) => Repository.post(`/api/PriceShippings/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/PriceShippings/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/PriceShippings/Submit`, payload),
};
