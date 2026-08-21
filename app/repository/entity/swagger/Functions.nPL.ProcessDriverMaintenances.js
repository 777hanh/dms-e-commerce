import Repository from "../../repository";

export default {
	Get: (payload) => Repository.post(`/api/ProcessDriverMaintenances/Get`, payload),
	GetNoDriver: (payload) => Repository.post(`/api/ProcessDriverMaintenances/GetNoDriver`, payload),
	GetById: (payload) => Repository.post(`/api/ProcessDriverMaintenances/GetById`, payload),
	EditReceiveInfo: (payload) => Repository.post(`/api/ProcessDriverMaintenances/EditReceiveInfo`, payload),
	EditReceive: (payload) => Repository.post(`/api/ProcessDriverMaintenances/EditReceive`, payload),
	ReceiveInfo: (payload) => Repository.post(`/api/ProcessDriverMaintenances/ReceiveInfo`, payload),
	ProcessReceive: (payload) => Repository.post(`/api/ProcessDriverMaintenances/ProcessReceive`, payload),
	EditComplete: (payload) => Repository.post(`/api/ProcessDriverMaintenances/EditComplete`, payload),
	ProcessComplete: (payload) => Repository.post(`/api/ProcessDriverMaintenances/ProcessComplete`, payload),
	BeforeReceive: (payload) => Repository.post(`/api/ProcessDriverMaintenances/BeforeReceive`, payload),
	UpdateExpectTime: (payload) => Repository.post(`/api/ProcessDriverMaintenances/UpdateExpectTime`, payload),
	UpdateQuantity: (payload) => Repository.post(`/api/ProcessDriverMaintenances/UpdateQuantity`, payload),
	Edit: (payload) => Repository.post(`/api/ProcessDriverMaintenances/Edit`, payload),
	ChangeStatus: (payload) => Repository.post(`/api/ProcessDriverMaintenances/ChangeStatus`, payload),
	Add: (payload) => Repository.post(`/api/ProcessDriverMaintenances/Add`, payload),
}
