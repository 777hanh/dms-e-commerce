import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/SaleInventoryImports/Get`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/SaleInventoryImports/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/SaleInventoryImports/Add`, payload),
	Edit: (payload) => Repository.post(`/api/SaleInventoryImports/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/SaleInventoryImports/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/SaleInventoryImports/Submit`, payload),
};
