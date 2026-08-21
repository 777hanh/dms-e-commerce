import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/WaterwayCabinets/Get`, payload),
    GetExport: (payload) => Repository.post(`/api/WaterwayCabinets/GetExport`, payload),
    GetActive: (payload) => Repository.post(`/api/WaterwayCabinets/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/WaterwayCabinets/GetById`, payload),
    Add: (payload) => Repository.post(`/api/WaterwayCabinets/Add`, payload),
    Export: (payload) => Repository.post(`/api/WaterwayCabinets/Export`, payload),
    Edit: (payload) => Repository.post(`/api/WaterwayCabinets/Edit`, payload),
    Deploy: (payload) => Repository.post(`/api/WaterwayCabinets/Deploy`, payload),
    Delete: (payload) => Repository.post(`/api/WaterwayCabinets/Delete`, payload),
    Return: (payload) => Repository.post(`/api/WaterwayCabinets/Return`, payload),
    GetById_Ver2: (payload) => Repository.post(`/api/WaterwayCabinets/GetById_Ver2`, payload),
    Add_Ver2: (payload) => Repository.post(`/api/WaterwayCabinets/Add_Ver2`, payload),
    Edit_Ver2: (payload) => Repository.post(`/api/WaterwayCabinets/Edit_Ver2`, payload),
    Delete_Ver2: (payload) => Repository.post(`/api/WaterwayCabinets/Delete_Ver2`, payload),
}
