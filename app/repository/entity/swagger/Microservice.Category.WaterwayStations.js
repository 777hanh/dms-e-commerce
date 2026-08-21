import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/WaterwayStations/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/WaterwayStations/GetActive`, payload),
    GetExport: (payload) => Repository.post(`/api/WaterwayStations/GetExport`, payload),
    GetDeploy: (payload) => Repository.post(`/api/WaterwayStations/GetDeploy`, payload),
    GetById: (payload) => Repository.post(`/api/WaterwayStations/GetById`, payload),
    GetById: (payload) => Repository.post(`/api/WaterwayStations/GetById`, payload),
    Add: (payload) => Repository.post(`/api/WaterwayStations/Add`, payload),
    Export: (payload) => Repository.post(`/api/WaterwayStations/Export`, payload),
    Edit: (payload) => Repository.post(`/api/WaterwayStations/Edit`, payload),
    Deploy: (payload) => Repository.post(`/api/WaterwayStations/Deploy`, payload),
    Return: (payload) => Repository.post(`/api/WaterwayStations/Return`, payload),
    Delete: (payload) => Repository.post(`/api/WaterwayStations/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/WaterwayStations/ChangeStatus`, payload),
    Add_Ver2: (payload) => Repository.post(`/api/WaterwayStations/Add_Ver2`, payload),
    Edit_Ver2: (payload) => Repository.post(`/api/WaterwayStations/Edit_Ver2`, payload),
    GetById_Ver2: (payload) => Repository.post(`/api/WaterwayStations/GetById_Ver2`, payload),
}
