import Repository from "../../repository";

export default {
    GetContract: (payload) => Repository.post(`/api/GasContracts/GetContract`, payload),
    CustomerAdd: (payload) => Repository.post(`/api/GasContracts/CustomerAdd`, payload),
    GetItemPrice: (payload) => Repository.post(`/api/GasContracts/GetItemPrice`, payload),
    GetById: (payload) => Repository.post(`/api/GasContracts/GetById`, payload),
    Edit: (payload) => Repository.post(`/api/GasContracts/Edit`, payload),
    Edit_Cancel: (payload) => Repository.post(`/api/GasContracts/Edit_Cancel`, payload),
    Edit_Push: (payload) => Repository.post(`/api/GasContracts/Edit_Push`, payload),
    Delete: (payload) => Repository.post(`/api/GasContracts/Delete`, payload),
    GetLastSale: (payload) => Repository.post(`/api/GasContracts/GetLastSale`, payload),
}
