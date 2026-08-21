import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Entrys/Get`, payload),
    GetByFactorID: (payload) => Repository.post(`/api/Entrys/GetByFactorID`, payload),
    GetByFactorEntry: (payload) => Repository.post(`/api/Entrys/GetByFactorEntry`, payload),
    GetNotifyByFactorID: (payload) => Repository.post(`/api/Entrys/GetNotifyByFactorID`, payload),
    GetActive: (payload) => Repository.post(`/api/Entrys/GetActive`, payload),
    AddEntry: (payload) => Repository.post(`/api/Entrys/AddEntry`, payload),
    EditEntry: (payload) => Repository.post(`/api/Entrys/EditEntry`, payload),
    DeleteEntry: (payload) => Repository.post(`/api/Entrys/DeleteEntry`, payload),
    AddFileDocument: (payload) => Repository.post(`/api/Entrys/AddFileDocument`, payload),
    DeleteFileDocument: (payload) => Repository.post(`/api/Entrys//api/Entrys/DeleteFileDocument`, payload),
};
