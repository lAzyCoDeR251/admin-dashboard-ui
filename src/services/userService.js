import userApi from "../api/userApi";

export const getUsers = async () => {
  const response = await userApi.get("/users");
  return response.data;
};