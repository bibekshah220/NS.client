import api from './api';

const getUserFromServer = async () => {
  try {
    const data = await api.get('/api/auth/user');
    return data;
  } catch (error) {
    return { success: false };
  }
};

export default getUserFromServer;