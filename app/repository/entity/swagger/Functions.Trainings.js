import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Trainings/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/Trainings/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/Trainings/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Trainings/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Trainings/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/Trainings/Submit`, payload),
    GetActive: (payload) => Repository.post(`/api/Trainings/GetActive`, payload),
    GetQuestions: (payload) => Repository.post(`/api/Trainings/GetQuestions`, payload),
    SaveAnswer: (payload) => Repository.post(`/api/Trainings/SaveAnswer`, payload),
    SubmitAnswers: (payload) => Repository.post(`/api/Trainings/SubmitAnswers`, payload),
};
