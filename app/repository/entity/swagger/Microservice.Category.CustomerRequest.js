import Repository from '../../repository';

export default {
	GetByID: (payload) => Repository.post(`/api/CustomerRequests/GetByID`, payload),
	Get: (payload) => Repository.post(`/api/CustomerRequests/Get`, payload),
	GetItem: (payload) => Repository.post(`/api/CustomerRequests/GetItem`, payload),
	Add: (payload) => Repository.post(`/api/CustomerRequests/Add`, payload),
	Edit: (payload) => Repository.post(`/api/CustomerRequests/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/CustomerRequests/Delete`, payload),
	Receive: (payload) => Repository.post(`/api/CustomerRequests/Receive`, payload),
	Submit: (payload) => Repository.post(`/api/CustomerRequests/Submit`, payload),
	Response: (payload) => Repository.post(`/api/CustomerRequests/Response`, payload),
};
