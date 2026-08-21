import Repository from "../../repository";

export default {
	Get: (payload) => Repository.post(`/api/SaleContracts/Get`, payload),
	GetActive: (payload) => Repository.post(`/api/SaleContracts/GetActive`, payload),
	GetById: (payload) => Repository.post(`/api/SaleContracts/GetById`, payload),
	Add: (payload) => Repository.post(`/api/SaleContracts/Add`, payload),
	Edit: (payload) => Repository.post(`/api/SaleContracts/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/SaleContracts/Delete`, payload),
};
