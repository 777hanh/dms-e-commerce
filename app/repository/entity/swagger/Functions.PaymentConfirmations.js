import Repository from "../../repository";

export default {
	GetByID: (payload) => Repository.post(`/api/PaymentConfirmations/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/PaymentConfirmations/Add`, payload),
	Edit: (payload) => Repository.post(`/api/PaymentConfirmations/Edit`, payload),
	Submit: (payload) => Repository.post(`/api/PaymentConfirmations/Submit`, payload),
};
