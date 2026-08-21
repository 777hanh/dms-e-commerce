import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/Factors/Get`, payload),
  GetActive: (payload) => Repository.post(`/api/Factors/GetActive`, payload),
  GetByID: (payload) => Repository.post(`/api/Factors/GetByID`, payload),
  AddFactor: (payload) => Repository.post(`/api/Factors/AddFactor`, payload),
  EditFactor: (payload) => Repository.post(`/api/Factors/EditFactor`, payload),
  DeleteFactor: (payload) => Repository.post(`/api/Factors/DeleteFactor`, payload),
};



