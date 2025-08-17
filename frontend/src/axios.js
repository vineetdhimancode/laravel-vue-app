import axios from 'axios';

const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  withCredentials: true,
  withXSRFToken: true,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// axiosClient.interceptors.request.use(config => {
//   const token = localStorage.getItem('token');
//   if (token) {
//     config.headers['Authorization'] = `Bearer ${token}`; 
//     }
//     return config;  
// })

axiosClient.interceptors.response.use(
  response => {
    return response;
  },
  error => {
    if (error.response.status === 401) {
      // Handle unauthorized access, e.g., redirect to login
    //   console.error('Unauthorized access - redirecting to login');
      // You can use a router to redirect to the login page
      // router.push('/login');
      router.push({name})
    }
    throw error;
  })

export default axiosClient;