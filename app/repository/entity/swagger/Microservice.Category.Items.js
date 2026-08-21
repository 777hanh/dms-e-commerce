import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post(`/api/Items/Get`, payload),
	GetByType: (payload) => Repository.post(`/api/Items/GetByType `, payload),
	GetActive: (payload) => Repository.post(`/api/Items/GetActive`, payload),
	GetByID: (payload) => Repository.post(`/api/Items/GetByID`, payload),
	Add: (payload) => Repository.post(`/api/Items/Add`, payload),
	Edit: (payload) => Repository.post(`/api/Items/Edit`, payload),
	Delete: (payload) => Repository.post(`/api/Items/Delete`, payload),
	GetByGoodTypeID: (payload) => Repository.post(`/api/Items/GetByGoodTypeID`, payload),
};
