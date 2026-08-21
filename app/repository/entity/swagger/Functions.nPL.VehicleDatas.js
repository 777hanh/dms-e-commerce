import Repository from "../../repository";

export default {
	GetListVehicleTeam: (payload) => Repository.post(`/api/VehicleDatas/GetListVehicleTeam`, payload),
	GetTotalVehicleByTeamID: (payload) => Repository.post(`/api/VehicleDatas/GetTotalVehicleByTeamID`, payload),
	GetLocationByLicensePlate: (payload) => Repository.post(`/api/VehicleDatas/GetLocationByLicensePlate`, payload),
	GetTotalVehicleByUser: (payload) => Repository.post(`/api/VehicleDatas/GetTotalVehicleByUser`, payload),
	GetDetailsByVehicleAndDriverID: (payload) => Repository.post(`/api/VehicleDatas/GetDetailsByVehicleAndDriverID`, payload),
}