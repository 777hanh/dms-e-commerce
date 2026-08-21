import Repository from "../../repository";

export default {
	GetCurrentMaintenance: () => Repository.post(`/api/ProcessRequestVehicles/GetCurrentMaintenance`),
	Get: (payload) => Repository.post(`/api/ProcessRequestVehicles/Get`, payload),
	GetHandoverLicensePlate: (payload) => Repository.post(`/api/ProcessRequestVehicles/GetHandoverLicensePlate`, payload),
	GetEvictionLicensePlateByDriverID: (payload) => Repository.post(`/api/ProcessRequestVehicles/GetEvictionLicensePlateByDriverID`, payload),
	GetLicensePlatesByDriverID: (payload) => Repository.post(`/api/ProcessRequestVehicles/GetLicensePlatesByDriverID`, payload),
	GetVehicleByDriverID: (payload) => Repository.post(`/api/ProcessRequestVehicles/GetVehicleByDriverID`, payload),
	GetById: (payload) => Repository.post(`/api/ProcessRequestVehicles/GetById`, payload),
	GetDocument: (payload) => Repository.post(`/api/ProcessRequestVehicles/GetDocument`, payload),
	Edit: (payload) => Repository.post(`/api/ProcessRequestVehicles/Edit`, payload),
	EditEvict: (payload) => Repository.post(`/api/ProcessRequestVehicles/EditEvict`, payload),
	ProcessReceive: (payload) => Repository.post(`/api/ProcessRequestVehicles/ProcessReceive`, payload),
	ProcessComplete: (payload) => Repository.post(`/api/ProcessRequestVehicles/ProcessComplete`, payload),
}
