import Repository from '../../repository';

export default {
	GetByID: (payload) => Repository.postcancel(`/api/PIAllocations/GetByID`, payload),
	GetByIDMobile: (payload) => Repository.post(`/api/PIAllocations/GetByIDMobile`, payload),
	Edit: (payload) => Repository.post(`/api/PIAllocations/Edit`, payload),
	Submit: (payload) => Repository.post(`/api/PIAllocations/Submit`, payload),
};
