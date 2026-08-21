import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ProductionCapacitys/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ProductionCapacitys/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/ProductionCapacitys/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/ProductionCapacitys/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ProductionCapacitys/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ProductionCapacitys/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ProductionCapacitys/Submit`, payload),
}
