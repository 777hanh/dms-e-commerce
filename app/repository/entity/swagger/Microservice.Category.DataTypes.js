import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/DataTypes/Get`, payload),
    GetActive: (payload) => Repository.post(`/api/DataTypes/GetActive`, payload),
    GetById: (payload) => Repository.post(`/api/DataTypes/GetById`, payload),
    Add: (payload) => Repository.post(`/api/DataTypes/Add`, payload),
    Edit: (payload) => Repository.post(`/api/DataTypes/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/DataTypes/Delete`, payload),

    GetListDataType: (payload) => Repository.post(`/api/DataTypes/GetListDataType`, payload),
    GetListDataTypeActive: (payload) => Repository.post(`/api/DataTypes/GetListDataTypeActive`, payload),
    GetDataTypeById: (payload) => Repository.post(`/api/DataTypes/GetDataTypeById`, payload),
    AddDataType: (payload) => Repository.post(`/api/DataTypes/AddDataType`, payload),
    EditDataType: (payload) => Repository.post(`/api/DataTypes/EditDataType`, payload),
    DeleteDataType: (payload) => Repository.post(`/api/DataTypes/DeleteDataType`, payload),
    ChangeStatusDatatype: (payload) => Repository.post(`/api/DataTypes/ChangeStatusDatatype`, payload),
    GetDataTypeByScreen: (payload) => Repository.post(`/api/DataTypes/GetDataTypeByScreen`, payload),
};
