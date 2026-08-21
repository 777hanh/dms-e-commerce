import Repository from "../../repository";

export default {
    GetByID: (payload) => Repository.post(`/api/Factors/GetByID`, payload),
    GetByList: (payload) => Repository.post(`/api/Factors/GetByList`, payload),
    GetByFactorEntry: (payload) => Repository.post(`/api/Entrys/GetByFactorEntry`, payload),


}
