import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/Orders/Get`, payload),
	GetAddress: (payload) => Repository.post(`/api/Orders/GetAddress`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/Orders/GetByID`, payload),
	GetByCustomerID: (payload) => Repository.post(`/api/Orders/GetByCustomerID`, payload),
	GetItems: (payload) => Repository.post(`/api/Orders/GetItems`, payload),
	EditPrices: (payload) => Repository.post(`/api/Orders/EditPrices`, payload),
	Add: (payload) => Repository.post(`/api/Orders/Add`, payload),
	Edit: (payload) => Repository.post(`/api/Orders/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/Orders/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/Orders/Submit`, payload),
	CheckInventory: (payload) => Repository.post(`/api/Orders/CheckInventory`, payload),
	Cancel: (payload) => Repository.post(`/api/Orders/Cancel`, payload),
	GetForCredit: (payload) => Repository.post(`/api/Orders/GetForCredit`, payload),
	GetDocuments: (payload) => Repository.post(`/api/Orders/GetDocuments`, payload),
};
