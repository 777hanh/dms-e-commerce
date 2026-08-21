import Repository from "../../repository";

export default {
	Get: (payload) => Repository.post(`/api/v2/OtherApprovals/Get`, payload),
	GetActive: (payload) => Repository.post(`/api/v2/OtherApprovals/GetActive`, payload),
	GetByID: (payload) => Repository.post(`/api/v2/OtherApprovals/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/v2/OtherApprovals/Add`, payload),
	Edit: (payload) => Repository.post(`/api/v2/OtherApprovals/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/v2/OtherApprovals/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/v2/OtherApprovals/Submit`, payload),
	Copy: (payload) => Repository.post(`/api/v2/OtherApprovals/Copy`, payload),
	Cancel: (payload) => Repository.post(`/api/v2/OtherApprovals/Cancel`, payload),
	GetReferenceID: () => Repository.post(`/api/v2/OtherApprovals/GetReferenceID`),
};
