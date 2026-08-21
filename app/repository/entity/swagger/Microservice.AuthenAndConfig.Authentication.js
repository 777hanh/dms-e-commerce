import Repository from "../../repository";

export default {
    LoginUserCmpnID: (payload) => Repository.post(`/api/authentication/LoginUserCmpnID`, payload),
    RefreshToken: (payload) => Repository.post(`/api/authentication/RefreshToken`, payload),
    CheckToken: (payload) => Repository.post(`/api/authentication/CheckToken`, payload),
    ChangePasswordUser: (payload) => Repository.post(`/api/authentication/ChangePasswordUser`, payload),
    Logout: (payload) => Repository.post(`/api/authentication/Logout`, payload),
}