import Repository from "../../repository";

export default {
	GetById: (payload) => Repository.post(`/api/ProcessAdjustment/GetById`, payload),
	Add: (payload) => Repository.post(`/api/ProcessAdjustment/Add`, payload),
	UpdateExpired: (payload) => Repository.post(`/api/ProcessAdjustment/UpdateExpired`, payload),
};
