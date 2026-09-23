import { apiClient }
from "./api.client.js";


const BASE =
  "/api/auth";

export const authService = {
  
  login(data) {
    
    const res = apiClient.post(
      `${BASE}/login`,
      data
    );
    
    
    return res
    
    
  },
  
  register(data) {
    return apiClient.post(
      `${BASE}/register`,
      data
    );
  },
  
  logout() {
    return apiClient.post(
      `${BASE}/logout`
    );
  },
  
  me() {
    return apiClient.get(
      `${BASE}/me`
    );
  },
  
  updateCredentials(data) {
    return apiClient.patch(
      `${BASE}/update-credentials`,
      data
    );
  }
};