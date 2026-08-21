import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/CustomerProfiles/Get`, payload),
	GetByManagement: (payload) => Repository.postcancel(`/api/CustomerProfiles/GetByManagement`, payload),
	GetById: (payload) => Repository.postcancel(`/api/CustomerProfiles/GetById`, payload),
	Add: (payload) => Repository.post(`/api/CustomerProfiles/Add`, payload),
	Edit: (payload) => Repository.post(`/api/CustomerProfiles/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/CustomerProfiles/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/CustomerProfiles/Submit`, payload),
};
