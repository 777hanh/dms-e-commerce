import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/PriceProposals/Get`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/PriceProposals/GetById`, payload),
	GetActive: (payload) => Repository.post(`/api/PriceProposals/GetActive`, payload),
	Add: (payload) => Repository.post(`/api/PriceProposals/Add`, payload),
	Edit: (payload) => Repository.post(`/api/PriceProposals/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/PriceProposals/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/PriceProposals/Submit`, payload),
	GetBasePrices: (payload) => Repository.post(`/api/PriceProposals/GetBasePrices`, payload),
};
