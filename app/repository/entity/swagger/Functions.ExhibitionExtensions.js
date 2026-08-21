import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ExhibitionExtensions/Get`, payload),
    Extend: (payload) => Repository.post(`/api/ExhibitionExtensions/Extend`, payload),
    Delete: (payload) => Repository.post(`/api/ExhibitionExtensions/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ExhibitionExtensions/Submit`, payload),
    GetByID: (payload) => Repository.post(`/api/ExhibitionExtensions/GetByID`, payload),

};
