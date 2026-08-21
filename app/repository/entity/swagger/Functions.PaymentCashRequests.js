import Repository from "../../repository";

export default {
	Get: (payload) => Repository.post(`/api/PaymentCashRequests/Get`, payload),
	GetByID: (payload) => Repository.post(`/api/PaymentCashRequests/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/PaymentCashRequests/Add`, payload),
	Edit: (payload) => Repository.post(`/api/PaymentCashRequests/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/PaymentCashRequests/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/PaymentCashRequests/Submit`, payload),
	Confirm: (payload) => Repository.post(`/api/PaymentCashRequests/Confirm`, payload),
};
