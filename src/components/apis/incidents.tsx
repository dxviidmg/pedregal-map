import axios from "axios";
import { getApiUrl } from "./utlis";

export const getIncidents = async (params) => {
  const apiUrl = new URL(getApiUrl("incident"));

  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      apiUrl.searchParams.append(key, value);
    });
  }

  try {
    const response = await axios.get(apiUrl, {
      headers: {},
    });
    return response;
  } catch (error) {
    return error;
  }
};