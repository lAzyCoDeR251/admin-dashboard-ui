const DUMMY_USER = {
  email: "admin@example.com",
  password: "admin123",
};

export const authService = {
  login: async ({ email, password }) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (
          email === DUMMY_USER.email &&
          password === DUMMY_USER.password
        ) {
          resolve({
            token: "fake-jwt-token-123456",
            user: {
              id: 1,
              name: "Admin User",
              email,
              role: "admin",
            },
          });
        } else {
          reject(new Error("Invalid email or password"));
        }
      }, 1200);
    });
  },

  logout: async () => {
    return Promise.resolve();
  },
};