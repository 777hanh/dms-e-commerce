import Repository from "../../repository";

export default {
	Get: (payload) => Repository.post(`/api/PaymentRequests/Get`, payload),
	GetByID: (payload) => Repository.post(`/api/PaymentRequests/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/PaymentRequests/Add`, payload),
	Edit: (payload) => Repository.post(`/api/PaymentRequests/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/PaymentRequests/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/PaymentRequests/Submit`, payload),
};
