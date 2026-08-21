import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/DocumentTypes/Get`, payload),
	GetActive: (payload) => Repository.post(`/api/DocumentTypes/GetActive`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/DocumentTypes/GetByID`, payload),
	GetDocuments: (payload) => Repository.post(`/api/DocumentTypes/GetDocuments`, payload),
	Add: (payload) => Repository.post(`/api/DocumentTypes/Add`, payload),
	Edit: (payload) => Repository.post(`/api/DocumentTypes/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/DocumentTypes/Delete`, payload),
};
