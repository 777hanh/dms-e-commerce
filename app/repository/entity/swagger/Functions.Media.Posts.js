import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/PostsMedia/Get`, payload),
    GetByID: (payload) => Repository.postcancel(`/api/PostsMedia/GetByID`, payload),
    GetActive: (payload) => Repository.post(`/api/PostsMedia/GetActive`, payload),
    Add: (payload) => Repository.post(`/api/PostsMedia/Add`, payload),
    Edit: (payload) => Repository.post(`/api/PostsMedia/Edit`, payload),
    Del: (payload) => Repository.post(`/api/PostsMedia/Del`, payload),
    Submit: (payload) => Repository.post(`/api/PostsMedia/Submit`, payload),
};
