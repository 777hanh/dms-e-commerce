import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/Vouchers/Get`, payload),
    GetById: (payload) => Repository.post(`/api/Vouchers/GetById`, payload),
    CheckVoucher: (payload) => Repository.post(`/api/Vouchers/CheckVoucher`, payload),
    Add: (payload) => Repository.post(`/api/Vouchers/Add`, payload),
    Edit: (payload) => Repository.post(`/api/Vouchers/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/Vouchers/Delete`, payload),
    ChangeStatus: (payload) => Repository.post(`/api/Vouchers/ChangeStatus`, payload),
}

