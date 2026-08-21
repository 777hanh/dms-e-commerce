import Repository from '../../repository';

export default {
    Get:(payload) => Repository.post(`/api/PIEvaluations/Get`, payload),
    GetConfigs: (payload) => Repository.post(`/api/PIEvaluations/GetConfigs`, payload),
    GetPI: (payload) => Repository.post(`/api/PIEvaluations/GetPI`, payload),
	GetByID: (payload) => Repository.postcancel(`/api/PIEvaluations/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/PIEvaluations/Add`, payload),
	Edit: (payload) => Repository.post(`/api/PIEvaluations/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/PIEvaluations/Delete`, payload),
	Submit: (payload) => Repository.post(`/api/PIEvaluations/Submit`, payload),
};
