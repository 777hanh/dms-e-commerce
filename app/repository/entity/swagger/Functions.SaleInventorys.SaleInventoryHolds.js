import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/SaleInventoryHolds/Get`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/SaleInventoryHolds/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/SaleInventoryHolds/Add`, payload),
	Edit: (payload) => Repository.post(`/api/SaleInventoryHolds/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/SaleInventoryHolds/Delete`, payload),
	Extend: (payload) => Repository.post(`/api/SaleInventoryHolds/Extend`, payload),
	Cancel: (payload) => Repository.post(`/api/SaleInventoryHolds/Cancel`, payload),
	Submit: (payload) => Repository.post(`/api/SaleInventoryHolds/Submit`, payload),
};
