import Repository from '../../repository';

export default {
	GetByID: (payload) => Repository.postcancel(`/api/CustomerArchived/GetById`, payload),
	Get: (payload) => Repository.post(`/api/CustomerArchived/Get`, payload),
	Add: (payload) => Repository.post(`/api/CustomerArchived/Add`, payload),
	Edit: (payload) => Repository.post(`/api/CustomerArchived/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/CustomerArchived/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/CustomerArchived/Submit`, payload),
};
