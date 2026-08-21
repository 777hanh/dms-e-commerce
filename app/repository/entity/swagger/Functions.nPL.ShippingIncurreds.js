import Repository from "../../repository";

export default {
	Get: (payload) => Repository.post(`/api/ShippingIncurreds/Get`, payload),
	GetActive: (payload) => Repository.post(`/api/ShippingIncurreds/GetActive`, payload),
	GetById: (payload) => Repository.post(`/api/ShippingIncurreds/GetById`, payload),
	Add: (payload) => Repository.post(`/api/ShippingIncurreds/Add`, payload),
	Edit: (payload) => Repository.post(`/api/ShippingIncurreds/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/ShippingIncurreds/Delete`, payload),
	GetRevenueByOID: (payload) => Repository.post(`/api/ShippingIncurreds/GetRevenueByOID`, payload),
	GetWaitingForApproval: () => Repository.post(`/api/ShippingIncurreds/GetWaitingForApproval`),
	GetNotWaitingForApproval: (payload) => Repository.post(`/api/ShippingIncurreds/GetNotWaitingForApproval`, payload),
	GetByOID: (payload) => Repository.post(`/api/ShippingIncurreds/GetByOID`, payload),
	GetByReferenceID: (payload) => Repository.post(`/api/ShippingIncurreds/GetByReferenceID`, payload),
	GetByOIDAndReferenceID: (payload) => Repository.post(`/api/ShippingIncurreds/GetByOIDAndReferenceID`, payload),
	GetViewApproval: (payload) => Repository.post(`/api/ShippingIncurreds/GetViewApproval`, payload),
	Approval: (payload) => Repository.post(`/api/ShippingIncurreds/Approval`, payload),
	MultipleApproval: (payload) => Repository.post(`/api/ShippingIncurreds/MultipleApproval`, payload),
	AddFee: (payload) => Repository.post(`/api/ShippingIncurreds/AddFee`, payload),
	AddRevenue: (payload) => Repository.post(`/api/ShippingIncurreds/AddRevenue`, payload),
	AddOther: (payload) => Repository.post(`/api/ShippingIncurreds/AddOther`, payload),
	AddRevenueForOrder: (payload) => Repository.post(`/api/ShippingIncurreds/AddRevenueForOrder`, payload),
};
