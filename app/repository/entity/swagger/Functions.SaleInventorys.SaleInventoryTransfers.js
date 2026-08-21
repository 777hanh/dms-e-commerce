import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/SaleInventoryTransfers/Get`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/SaleInventoryTransfers/GetByID`, payload),
	GetOrder: (payload) => Repository.post(`/api/SaleInventoryTransfers/GetOrder`, payload),
	GetWatch: (payload) => Repository.post(`/api/SaleInventoryTransfers/GetWatch`, payload),
	Add: (payload) => Repository.post(`/api/SaleInventoryTransfers/Add`, payload),
	Edit: (payload) => Repository.post(`/api/SaleInventoryTransfers/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/SaleInventoryTransfers/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/SaleInventoryTransfers/Submit`, payload),
};
