import Repository from "../../repository";

export default {
    GetListMenu: (payload) => Repository.post(`/api/menu/GetListMenu`, payload),
    GetParentID: (payload) => Repository.post(`/api/menu/GetParentID`, payload),
    GetMenuById: (payload) => Repository.post(`/api/menu/GetMenuById`, payload),
    AddMenu: (payload) => Repository.post(`/api/menu/AddMenu`, payload),
    EditMenu: (payload) => Repository.post(`/api/menu/EditMenu`, payload),
    EditStatus: (payload) => Repository.post(`/api/menu/EditStatus`, payload),
    GetListMenuByGroupID: (payload) => Repository.post(`/api/menu/GetListMenuByGroupID`, payload),
    GetMenuRightByGroupID: (payload) => Repository.post(`/api/menu/GetMenuRightByGroupID`, payload),
    EditMenuRightByGroupID: (payload) => Repository.post(`/api/menu/EditMenuRightByGroupID`, payload),
    EditMenuRight: (payload) => Repository.post(`/api/menu/EditMenuRight`, payload),
    GetMenu: (payload) => Repository.post(`/api/System/GetMenu`, payload), // Customer API Gasthoidai
};
