import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DisplayCabinets/Get`, payload),
    GetById: (payload) => Repository.postcancel(`/api/DisplayCabinets/GetByID`, payload),
    Add: (payload) => Repository.post(`/api/DisplayCabinets/Add`, payload),
    Edit: (payload) => Repository.post(`/api/DisplayCabinets/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/DisplayCabinets/Delete`, payload),
    Submit: (payload) => Repository.post(`/api/DisplayCabinets/Submit`, payload),
    GetActive: (payload) => Repository.post(`/api/DisplayCabinets/GetActive`, payload),
    UpdateComfirm: (payload) => Repository.post(`/api/DisplayCabinets/UpdateComfirm`, payload),
    UpdateCusComfirm: (payload) => Repository.post(`/api/DisplayCabinets/UpdateCusComfirm`, payload),
};
