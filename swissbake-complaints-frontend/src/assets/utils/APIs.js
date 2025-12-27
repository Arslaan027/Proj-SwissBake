import { apiFetch } from "./common";

// user
export const loginUser = (data) => apiFetch(`auth/login`, "POST", data);
export const registerUser = (data) => apiFetch(`auth/register`, "POST", data);
export const updateUserPasssword = (data) => apiFetch(`auth/update-password`, "PUT", data);
export const getUserByDepartment = (department) => apiFetch(`auth/users/by-department?department=${department}`);
export const getAllUsers = () => apiFetch(`auth/all-Users`);
export const updateUserByEmpId = (employeeId,data) => apiFetch(`auth/edit-Users/${employeeId}`, "PUT", data);
export const deleteUser = (employeeId) => apiFetch(`auth/delete-Users/${employeeId}`, "DELETE");
// post complaint
export const postComplaint = (data) => apiFetch(`complaint`, "POST", data);
export const getAllComplaints = () => apiFetch(`complaint`);
export const findByComplaintId = (complaintId) => apiFetch(`complaint?complaints=${complaintId}`);
export const updateComplaints = (complaintId, data) => apiFetch(`complaint?complaintId=${complaintId}`, "PUT", data);
export const getUserStats = (userId) => apiFetch(`complaint/user-full-stats?userId=${userId}`);
export const uploadFiles = (complaintId,data) => apiFetch(`complaint/upload-files?complaintId=${complaintId}`, "POST", data);
export const deleteComplaint = (complaintId) => apiFetch(`complaint?complaintId=${complaintId}`, "DELETE");

// logger
export const createLog = (data) => apiFetch(`logger/create`, "POST", data);
export const getByDepartment = (department,data) => apiFetch(`logger/department?department=${department}`,"GET", data);
export const getAllLogs = () => apiFetch(`logger/all`);
export const getByComplaintId = (complaintId) => apiFetch(`logger/complaintId?complaintId=${complaintId}`);
export const getByGeneratedBy = (email) => apiFetch(`logger/generatedBy?generatedBy=${email}`);

// comments
export const addComments = (data) => apiFetch(`comments`, "POST", data);
export const updateComments = (data) => apiFetch(`comments/update`, "PUT", data);
export const getCommentByComplaintId = (complaintId,data) => apiFetch(`comments/by-complaint?complaint_id=${complaintId}`,"GET",data);
export const getByCommentedUser = (email,data) => apiFetch(`comments/by-user?commentedBy=${email}`,"GET",data);

// notifications
export const pushNotification = (data) => apiFetch(`notification`, "POST", data);
export const getNotifications = (data) => apiFetch(`notification`,data);
export const readMarker = (data) => apiFetch(`notification/2/read`, "PUT", data);
export const readUsers = (email) => apiFetch(`notification/read?user_email=${email}`);

// analytics
export const totalPriorityBased = (data) => apiFetch(`analytics/priority`,data);
export const totalDepartmentBased = () => apiFetch(`analytics/department`);
export const totalStatusBased = () => apiFetch(`analytics/status`);
export const dateBasedPriority = (date,data) => apiFetch(`analytics/priority/date-range?fromDate=${date}`,"GET",data);
export const dateBasedDepartment = (date) => apiFetch(`analytics/department/date-range?fromDate=${date}`);
export const dateBasedStatus = (date,data) => apiFetch(`analytics/status/date-range?fromDate=${date}`,"GET",data);

