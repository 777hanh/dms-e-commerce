import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/SaleInventorys/Get`, payload),
	GetMobile: (payload) => Repository.post(`/api/SaleInventorys/GetMobile`, payload),
	GetItem: (payload) => Repository.postcancel(`/api/SaleInventorys/GetItem`, payload),
};
