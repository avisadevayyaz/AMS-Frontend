import { handleError, toaster } from "../utils/handleError";
import axios from "axios";

// export const postApi = async ({ url, login = false, credentials = {} }) => {

//   try {
//     const response = await axios.post(url, credentials, {
//       headers: {
//         Authorization: import.meta.env.VITE_ACCESS_TOKEN,
//         "Content-Type": "application/json",
//       },
//     });


//     if (response.status === 200) {
//       if (login) {
//         if (response.data.user.role !== "admin" && response.data.user.role !== "hr" && response.data.user.role !== "employee") {
//           throw new Error("Not Authorized");
//         } else {
//           return response.data;
//         }
//       } else {
//         return response.data;
//       }
//     }
//   } catch (error) {
//     console.log("error in api methods", error);
//     throw error;
//   }
// };


const getAuthHeaders = () => {
  let getToken = JSON.parse(localStorage.getItem("accessToken"));
  if (!getToken) getToken = JSON.parse(sessionStorage.getItem("accessToken"));
  const token = getToken ? getToken : null;

  return {
    Authorization: token,
    "Content-Type": "application/json",
    "ngrok-skip-browser-warning": "true",
  };
};

// Function to refresh the access token
const refreshToken = async () => {
  try {
    const storedRefreshToken = localStorage.getItem("refreshToken");
    if (!storedRefreshToken) throw new Error("No refresh token available");

    const response = await axios.post(import.meta.env.VITE_REFRESH_TOKEN_URL, {
      refreshToken: storedRefreshToken,
    });

    if (response.status === 200) {
      const { accessToken, refreshToken: newRefreshToken } = response.data;

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", newRefreshToken);

      return accessToken;
    }
  } catch (error) {
    console.error("Refresh token failed:", error);
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    throw error;
  }
};

// Function to handle API requests with error handling
const handleApiRequest = async (requestFunc, url, data = {}) => {
  try {
    return await requestFunc(url, data);
  } catch (error) {
    if (error.response?.status === 401) {
      try {
        console.log("Access token expired. Refreshing...");
        const newAccessToken = await refreshToken();

        return await requestFunc(url, data, newAccessToken);
      } catch (refreshError) {
        console.error("Refresh failed, forcing logout.");
        toaster({ error: refreshError });
        throw refreshError;
      }
    } else {
      const formattedError = handleError(error); // Using existing handleError
      // toaster({ error: formattedError }); 
      throw formattedError;
    }
  }
};

// POST API
export const postApi = async ({ url, login = false, credentials  = {} }) => {
  return handleApiRequest(
    async (url, data) => {
      const response = await axios.post(url, data, {
        headers: getAuthHeaders(),
      });

      if (response.status === 200) {
        // if (login && response.data.user.status !== "admin") throw new Error({message:"Not Authorized"});
        return response.data;
      }
    },
    url,
    credentials
  );
};


// export const getApi = async ({ url }) => {
//   try {
//     const response = await axios.get(`${url}`, {
//       headers: {
//         Authorization: import.meta.env.VITE_ACCESS_TOKEN,
//       },
//     });
//     if (response.status === 200) {
//       return response.data;
//     }
//   } catch (error) {
//     throw error;
//   }
// };

export const getApi = async ({ url }) => {
  console.log("url", url);
  return handleApiRequest(async (url) => {
    const response = await axios.get(url, { headers: getAuthHeaders() });

    if (response.status === 200) return response.data;
  }, url);
};

export const getUsersApi = async ({ credentials, url }) => {
  try {
    const { signal, search } = credentials;

    const response = await axios.get(`${url}${search}`, {
      headers: {
        Authorization: import.meta.env.VITE_ACCESS_TOKEN,
      },
      signal: signal,
    });
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    throw error;
  }
};





export const getByIdApi = async ({ url, credentials, isDelete = false }) => {
  console.log("url", url);
  try {
    const response = await axios.get(`${url}/${credentials}`, {
      headers: {
        Authorization: import.meta.env.VITE_ACCESS_TOKEN,
        "Content-Type": "application/json",
      },
    });
    console.log("response", response);
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {

    throw error;
  }
};

export const getById = async ({ url }) => {
  console.log(url);
  try {
    const response = await axios.get(`${url}`, {
      headers: getAuthHeaders(),
    });
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    throw handleError(error);
  }
};

export const uploadImage = async ({ url, file, id }) => {
  try {
    const formData = new FormData();
    formData.append("file", file);

    const response = await axios.post(`${url}`, formData, {
      headers: {
        authorization: import.meta.env.VITE_ACCESS_TOKEN,
        "Content-Type": "multipart/form-data",
        userid: id,
      },
    });
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
  }
};


// export const uploadfile = async ({ url, file, userid }) => {

//   try {
//     const formData = new FormData();
//     formData.append("file", file);

//     const response = await axios.post(`${url}`, formData, {
//       headers: {
//         authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//         "Content-Type": "multipart/form-data",
//         userid: userid,
//       },
//     });
//     if (response.status === 200) {
//       return response;
//     }
//   } catch (error) {
//     throw handleError(error);
//   }
// };

export const uploadProfileImage = async ({ url, file, userid }) => {
  try {
   
    const formData = new FormData();
    formData.append("file", file);
    formData.append("user_id", userid); 
    const response = await axios.post(`${url}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    if (response.status === 200) {
      return response.data;
    }
  } catch (error) {
    console.error("Upload file error:", error);
    throw handleError(error);
  }
};

export const deleteImage = async ({ url, imgUrl }) => {
  try {
    const response = await axios.post(
      url,
      { url: imgUrl },
      {
        headers: {
          authorization: import.meta.env.VITE_ACCESS_TOKEN,
          "Content-Type": "application/json",
        },
      }
    );
    if (response.status === 200) {
      return response;
    }
  } catch (error) {
    console.log(error);
  }
};



// export const patchApi = async ({ url, credentials = {} }) => {
//   console.log("credentials", credentials);

//   return handleApiRequest(
//     async (url, data) => {
//       const response = await axios.patch(url, data, {
//         headers: getAuthHeaders(),
//       });

//       if (response.status === 200) {
//         return response.data;
//       }
//     },
//     url,
//     credentials
//   );
// };

// export const getApi = async ({ url }) => {
//   console.log("url", url);
//   return handleApiRequest(async (url) => {
//     const response = await axios.get(url, { headers: getAuthHeaders() });

//     if (response.status === 200) return response.data;
//   }, url);
// };

// GET Users API
// export const getUsersApi = async ({ credentials, url }) => {
//   return handleApiRequest(async (url) => {
//     const { signal, search } = credentials;
//     const response = await axios.get(`${url}${search}`, {
//       headers: getAuthHeaders(),
//       signal,
//     });

//     if (response.status === 200) return response.data;
//   }, url);
// };

// GET By ID API
// export const getByIdApi = async ({ url, credentials }) => {
//   return handleApiRequest(async (url) => {
//     const response = await axios.get(`${url}/${credentials}`, {
//       headers: getAuthHeaders(),
//     });

//     if (response.status === 200) return response.data;
//   }, url);
// };

// General GET By ID
// export const getById = async ({ url }) => {
//   return handleApiRequest(async (url) => {
//     const response = await axios.get(url, { headers: getAuthHeaders() });

//     if (response.status === 200) return response.data;
//   }, url);
// };

// UPLOAD IMAGE API
// export const uploadImage = async ({ url, file, id }) => {
//   console.log("api call")
//   console.log("file",file)
//   return handleApiRequest(
//     async (url) => {
//       const formData = new FormData();
//       formData.append("file", file);

//       const response = await axios.post(url, formData, {
//         headers: { "Content-Type": "multipart/form-data", userid: id },
//       });

//       console.log("response",response)

//       if (response.data.user.status === 200) return response;
//     },
//     url
//   );
// };

// export const uploadImage = async ({ url, file, userid }) => {
//   console.log("url", url);
//   console.log("file", file);
//   console.log("userid", userid);

//   try {
//     const formData = new FormData();
//     formData.append("file", file);

//     const response = await axios.post(`${url}`, formData, {
//       headers: {
//         authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//         "Content-Type": "multipart/form-data",
//         userid: userid,
//       },
//     });
//     console.log("response", response);
//     if (response.status === 200) {
//       return response;
//     }
//   } catch (error) {
//     throw handleError(error);
//   }
// };

// export const deleteImage = async ({ url, imgUrl }) => {
//   console.log(url, url);
//   console.log(imgUrl, imgUrl);
//   try {
//     const response = await axios.post(
//       url,
//       { url: imgUrl },
//       {
//         headers: {
//           authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//           "Content-Type": "application/json",
//         },
//       }
//     );
//     if (response.status === 200) {
//       // console.log(response.data);
//       return response;
//     }
//   } catch (error) {
//     console.log(error);
//   }
// };

// // DELETE IMAGE API
// export const deleteImage = async ({ url, imgUrl }) => {
//   return handleApiRequest(
//     async (url) => {
//       const response = await axios.post(url, { url: imgUrl }, { headers: getAuthHeaders() });

//       if (response.status === 200) return response;
//     },
//     url
//   );
// };

