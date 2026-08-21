import Repository from '../../repository';

export default {
	Get: (payload) => Repository.post('/api/Shipping/Get', payload),
	GetByID: (payload) => Repository.postcancel('/api/Shipping/GetByID', payload),
	GetMapDetailByID: (payload) => Repository.postcancel('/api/Shipping/GetMapDetailByID', payload),
	GetMonitorByID: (payload) => Repository.postcancel('/api/Shipping/GetMonitorByID', payload),
	GetMonitorSOByID: (payload) => Repository.postcancel('/api/Shipping/GetMonitorSOByID', payload),
	GetMonitorSO: (payload) => Repository.post('/api/Shipping/GetMonitorSO', payload),
	GetListSO: (payload) => Repository.post('/api/Shipping/GetListSO', payload),
	GetListItemBySO: (payload) => Repository.post('/api/Shipping/GetListItemBySO', payload),
	GetSOByID: (payload) => Repository.post('/api/Shipping/GetSOByID', payload),
	GetMoblie: (payload) => Repository.post('/api/Shipping/GetMoblie', payload),
	GetHistory: (payload) => Repository.post('/api/Shipping/GetHistory', payload),
	GetKPI: (payload) => Repository.post('/api/Shipping/GetKPI', payload),
	Add: (payload) => Repository.post('/api/Shipping/Add', payload),
	Edit: (payload) => Repository.post('/api/Shipping/Edit', payload),
	Delete: (payload) => Repository.post('/api/Shipping/Delete', payload),
	Submit: (payload) => Repository.post('/api/Shipping/Submit', payload),
	Confirm: (payload) => Repository.post('/api/Shipping/Confirm', payload),
	Running: (payload) => Repository.post('/api/Shipping/Running', payload),
	Finished: (payload) => Repository.post('/api/Shipping/Finished', payload),
	Cancel: (payload) => Repository.post('/api/Shipping/Cancel', payload),
	GetDashboard : (payload) => Repository.post('/api/Shipping/GetDashboard', payload),
	GetDrivers : (payload) => Repository.post('/api/Shipping/GetDrivers', payload),
	GetMapNow : (payload) => Repository.post('/api/Shipping/GetMapNow', payload),
	GetLicensePlateByDriverID : (payload) => Repository.post('/api/Shipping/GetLicensePlateByDriverID', payload),


};
