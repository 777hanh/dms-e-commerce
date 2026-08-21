import Repository from "../../repository";

export default {
  Get: (payload) => Repository.post(`/api/DepotByCustomers/Get`, payload),
  GetByID: (payload) => Repository.post(`/api/DepotByCustomers/GetByID`, payload),
  Add: (payload) => Repository.post(`/api/DepotByCustomers/Add`, payload),
  Edit: (payload) => Repository.post(`/api/DepotByCustomers/Edit`, payload),
};

