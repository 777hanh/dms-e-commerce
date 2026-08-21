import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/ContractLiquidations/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/ContractLiquidations/GetActive`, payload),
    GetByID: (payload) => Repository.post(`/api/ContractLiquidations/GetByID`, payload),
    GetContracts: (payload) => Repository.post(`/api/ContractLiquidations/GetContracts`, payload),
    Add: (payload) => Repository.post(`/api/ContractLiquidations/Add`, payload),
    Edit: (payload) => Repository.post(`/api/ContractLiquidations/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/ContractLiquidations/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/ContractLiquidations/Submit`, payload),
}
