export const saveUserData = (userData) => {
  localStorage.setItem('userData', JSON.stringify(userData));
};

export const getUserData = () => {
  const userData = localStorage.getItem('userData');
  if (userData) {
    try {
      return JSON.parse(userData);
    } catch (e) {
      return null;
    }
  }
  return null;
};

export const clearUserData = () => {
  localStorage.removeItem('userData');
};

export const isAdmin = () => {
  const userData = getUserData();
  return userData && userData.role === 'ADMIN';
};

export const isAuthenticated = () => {
  return getUserData() !== null;
};

