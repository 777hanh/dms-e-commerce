import Repository from "../../repository";

export default {
    Get: (payload) => Repository.post(`/api/AttachFiles/Get`, payload),
    Add: (payload) => Repository.post(`/api/AttachFiles/Add`, payload),
    AddBase64: (payload) => Repository.post(`/api/AttachFiles/AddBase64`, payload),
    AddFileCont: (payload) => Repository.post(`/api/AttachFiles/AddFileCont`, payload),
    AddFileDriver: (payload) => Repository.post(`/api/AttachFiles/AddFileDriver`, payload),
    Edit: (payload) => Repository.post(`/api/AttachFiles/Edit`, payload),
    Delete: (payload) => Repository.post(`/api/AttachFiles/Delete`, payload),
    GetFileDriver: (payload) => Repository.post(`/api/AttachFiles/GetFileDriver`, payload),
    DeleteFileByOID: (payload) => Repository.post(`/api/AttachFiles/DeleteFileByOID`, payload),
    // similar with Add method but for return the upload progress
    UploadFileProgress: (payload, progressPayload) => {
        return Repository.uploadFileProgress(`/api/AttachFiles/Add`, payload, (progressEvent) => {
            progressPayload(progressEvent);
        });
    },
    // similar with Edit method but for return the upload progress
    UploadEditFileProgress: (payload, progressPayload) => {
        return Repository.uploadFileProgress(`/api/AttachFiles/Edit`, payload, (progressEvent) => {
            progressPayload(progressEvent);
        });
    },
};
