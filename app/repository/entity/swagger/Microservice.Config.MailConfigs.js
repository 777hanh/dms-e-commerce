import Repository from "../../repository";

export default {
    TestMail: (payload) => Repository.post(`/api/MailConfigs/TestMail`, payload),
    GetByCompany: (payload) => Repository.post(`/api/MailConfigs/GetByCompany`, payload),
    Add: (payload) => Repository.post(`/api/MailConfigs/Add`, payload),
    Delete: (payload) => Repository.post(`/api/MailConfigs/Delete`, payload),
}
