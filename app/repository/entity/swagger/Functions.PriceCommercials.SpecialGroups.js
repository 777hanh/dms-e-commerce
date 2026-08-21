import Repository from '../../repository';

export default {
    Get: (payload) => Repository.post(`/api/SpecialGroups/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/SpecialGroups/GetActive`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/SpecialGroups/GetById`, payload),
    Add: (payload) => Repository.post(`/api/SpecialGroups/Add`, payload),
    Edit: (payload) => Repository.post(`/api/SpecialGroups/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/SpecialGroups/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/SpecialGroups/Submit`, payload),
};
