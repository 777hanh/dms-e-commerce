import Repository from "../../repository";

export default {
	GetByOID: (payload) => Repository.post(`/api/ShippingsDetailsByTollFees/GetByOID`, payload),
	Add: (payload) => Repository.post(`/api/ShippingsDetailsByTollFees/Add`, payload),
	Edit: (payload) => Repository.post(`/api/ShippingsDetailsByTollFees/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/ShippingsDetailsByTollFees/Delete`, payload),
}