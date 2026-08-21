import Repository from "../../repository";

export default {
	Get: (payload) => Repository.post(`/api/ProcessDriverRepairs/Get`, payload),
	GetRescueInfo: () => Repository.post(`/api/ProcessDriverRepairs/GetRescueInfo`),
	GetMaintenances: () => Repository.post(`/api/ProcessDriverRepairs/GetMaintenances`),
	GetById: (payload) => Repository.post(`/api/ProcessDriverRepairs/GetById`, payload),
	Add: (payload) => Repository.post(`/api/ProcessDriverRepairs/Add`, payload),
	EditComplete: (payload) => Repository.post(`/api/ProcessDriverRepairs/EditComplete`, payload),
	EditReceive: (payload) => Repository.post(`/api/ProcessDriverRepairs/EditReceive`, payload),
	EditReceiveInfo: (payload) => Repository.post(`/api/ProcessDriverRepairs/EditReceiveInfo`, payload),
	ReceiveInfo: (payload) => Repository.post(`/api/ProcessDriverRepairs/ReceiveInfo`, payload),
	ProcessReceive: (payload) => Repository.post(`/api/ProcessDriverRepairs/ProcessReceive`, payload),
	ProcessComplete: (payload) => Repository.post(`/api/ProcessDriverRepairs/ProcessComplete`, payload),
	GetMaintenanceSupplyPrices: (payload) => Repository.post(`/api/ProcessDriverRepairs/GetMaintenanceSupplyPrices`, payload),
	Edit: (payload) => Repository.post(`/api/ProcessDriverRepairs/Edit`, payload),
	ChangeStatus: (payload) => Repository.post(`/api/ProcessDriverRepairs/ChangeStatus`, payload),
	AddNoDriver: (payload) => Repository.post(`/api/ProcessDriverRepairs/AddNoDriver`, payload),
}
