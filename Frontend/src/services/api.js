// // const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000';

// // function getAuthToken() {
// //   return localStorage.getItem('authToken');
// // }

// // function setAuthToken(token) {
// //   if (token) {
// //     localStorage.setItem('authToken', token);
// //   } else {
// //     localStorage.removeItem('authToken');
// //   }
// // }

// // function authHeaders() {
// //   const token = getAuthToken();
// //   const headers = {};
// //   if (token) {
// //     headers['Authorization'] = `Bearer ${token}`;
// //   }
// //   return headers;
// // }

// // async function handleResponse(response) {
// //   const contentType = response.headers.get('content-type') || '';

// //   if (contentType.includes('application/json')) {
// //     const data = await response.json();
// //     if (!response.ok) {
// //       const message = data.message || data.error || data.detail || `Request failed (${response.status})`;
// //       const error = new Error(message);
// //       error.status = response.status;
// //       error.data = data;
// //       throw error;
// //     }
// //     return data;
// //   }

// //   if (!response.ok) {
// //     const error = new Error(`Request failed (${response.status})`);
// //     error.status = response.status;
// //     throw error;
// //   }

// //   return response;
// // }

// // function resolveUrl(path) {
// //   if (path.startsWith('http://') || path.startsWith('https://')) {
// //     return path;
// //   }
// //   if (path.startsWith('/')) {
// //     return `${API_BASE_URL}${path}`;
// //   }
// //   return `${API_BASE_URL}/${path}`;
// // }

// // export const api = {
// //   baseUrl: API_BASE_URL,
// //   getAuthToken,
// //   setAuthToken,
// //   resolveUrl,



// // async signup({ name, email, password }) {
// //   const response = await fetch(resolveUrl('/api/auth/signup'), {
// //     method: 'POST',
// //     credentials: 'include',
// //     headers: {
// //       'Content-Type': 'application/json',
// //     },
// //     body: JSON.stringify({
// //       username: name,
// //       email,
// //       password,
// //     }),
// //   });

// //   return handleResponse(response);
// // },




// // async login({ email, password }) {
// //   const response = await fetch(resolveUrl('/api/auth/login'), {
// //     method: 'POST',
// //     credentials: 'include',
// //     headers: {
// //       'Content-Type': 'application/json',
// //     },
// //     body: JSON.stringify({ email, password }),
// //   });

// //   return handleResponse(response);
// // },

// // async getProfile() {
// //   const response = await fetch(resolveUrl('/api/auth/profile'), {
// //     method: 'GET',
// //     credentials: 'include',
// //   });

// //   return handleResponse(response);
// // },

// // async logout() {
// //   try {
// //     await fetch(resolveUrl('/api/auth/logout'), {
// //       method: 'POST',
// //       credentials: 'include',
// //     });
// //   } finally {
// //     setAuthToken(null);
// //   }
// // },

// // async uploadImage(file, onProgress) {
// //   return new Promise((resolve, reject) => {
// //     const formData = new FormData();
// //     formData.append('image', file);

// //     const xhr = new XMLHttpRequest();
// //     xhr.open('POST', resolveUrl('/api/images/upload'));
// //     xhr.withCredentials = true;

// //     if (onProgress) {
// //       xhr.upload.addEventListener('progress', (e) => {
// //         if (e.lengthComputable) {
// //           onProgress(Math.round((e.loaded / e.total) * 100));
// //         }
// //       });
// //     }

// //     xhr.addEventListener('load', () => {
// //       try {
// //         const data = JSON.parse(xhr.responseText);

// //         if (xhr.status >= 200 && xhr.status < 300) {
// //           resolve(data);
// //         } else {
// //           const message =
// //             data.message || data.error || `Upload failed (${xhr.status})`;
// //           const error = new Error(message);
// //           error.status = xhr.status;
// //           error.data = data;
// //           reject(error);
// //         }
// //       } catch (e) {
// //         if (xhr.status >= 200 && xhr.status < 300) {
// //           resolve({});
// //         } else {
// //           reject(new Error(`Upload failed (${xhr.status})`));
// //         }
// //       }
// //     });

// //     xhr.addEventListener('error', () => {
// //       reject(new Error('Unable to upload this image. Please try again.'));
// //     });

// //     xhr.send(formData);
// //   });
// // },



// // async getMyImages() {
// //   const response = await fetch(resolveUrl('/api/images/my-images'), {
// //     method: 'GET',
// //     credentials: 'include',
// //   });

// //   return handleResponse(response);
// // },

// // async detectImage(file) {
// //   const formData = new FormData();
// //   formData.append('image', file);

// //   const response = await fetch(resolveUrl('/api/images/detect'), {
// //     method: 'POST',
// //     credentials: 'include',
// //     body: formData,
// //   });

// //   return handleResponse(response);
// // },

// // async getImageById(id) {
// //   const response = await fetch(resolveUrl(`/api/images/${id}`), {
// //     method: 'GET',
// //     credentials: 'include',
// //   });

// //   return handleResponse(response);
// // },
// // };







// // const API_BASE_URL = (
// //   import.meta.env.VITE_API_BASE_URL || "http://localhost:3000"
// // ).replace(/\/+$/, "");

// // function resolveUrl(path) {
// //   if (/^https?:\/\//i.test(path)) return path;

// //   return `${API_BASE_URL}/${String(path).replace(/^\/+/, "")}`;
// // }

// // async function handleResponse(response) {
// //   const contentType = response.headers.get("content-type") || "";
// //   let data = null;

// //   if (contentType.includes("application/json")) {
// //     data = await response.json();
// //   } else {
// //     const text = await response.text();
// //     data = text || null;
// //   }

// //   if (!response.ok) {
// //     const message =
// //       data?.message ||
// //       data?.error ||
// //       `Request failed (${response.status})`;

// //     const error = new Error(message);
// //     error.status = response.status;
// //     error.data = data;
// //     throw error;
// //   }

// //   return data;
// // }

// // async function request(path, options = {}) {
// //   let response;

// //   try {
// //     response = await fetch(resolveUrl(path), {
// //       ...options,
// //       credentials: "include",
// //       headers: {
// //         ...(options.body instanceof FormData
// //           ? {}
// //           : { "Content-Type": "application/json" }),
// //         ...options.headers,
// //       },
// //     });
// //   } catch {
// //     throw new Error(
// //       "Cannot connect to the backend. Check that the server is running and the API URL is correct."
// //     );
// //   }

// //   return handleResponse(response);
// // }

// // export const api = {
// //   baseUrl: API_BASE_URL,
// //   resolveUrl,

// //   async signup({ name, email, password }) {
// //     return request("/api/auth/signup", {
// //       method: "POST",
// //       body: JSON.stringify({
// //         username: name.trim(),
// //         email: email.trim(),
// //         password,
// //       }),
// //     });
// //   },

// //   async login({ email, password }) {
// //     return request("/api/auth/login", {
// //       method: "POST",
// //       body: JSON.stringify({
// //         email: email.trim(),
// //         password,
// //       }),
// //     });
// //   },

// //   async getProfile() {
// //     return request("/api/auth/profile");
// //   },

// //   async logout() {
// //     try {
// //       return await request("/api/auth/logout", {
// //         method: "POST",
// //       });
// //     } finally {
// //       // Remove any token left over from the old frontend implementation.
// //       localStorage.removeItem("authToken");
// //     }
// //   },

// //   async uploadImage(file, onProgress) {
// //     if (!file) {
// //       throw new Error("Please select an image first.");
// //     }

// //     const formData = new FormData();
// //     formData.append("image", file);

// //     // XMLHttpRequest supports upload progress.
// //     return new Promise((resolve, reject) => {
// //       const xhr = new XMLHttpRequest();

// //       xhr.open("POST", resolveUrl("/api/images/upload"));
// //       xhr.withCredentials = true;

// //       if (onProgress) {
// //         xhr.upload.addEventListener("progress", (event) => {
// //           if (event.lengthComputable) {
// //             onProgress(
// //               Math.round((event.loaded / event.total) * 100)
// //             );
// //           }
// //         });
// //       }

// //       xhr.addEventListener("load", () => {
// //         let data;

// //         try {
// //           data = JSON.parse(xhr.responseText);
// //         } catch {
// //           data = null;
// //         }

// //         if (xhr.status >= 200 && xhr.status < 300) {
// //           resolve(data);
// //           return;
// //         }

// //         const error = new Error(
// //           data?.message || `Upload failed (${xhr.status})`
// //         );

// //         error.status = xhr.status;
// //         error.data = data;
// //         reject(error);
// //       });

// //       xhr.addEventListener("error", () => {
// //         reject(new Error("Unable to connect to the backend."));
// //       });

// //       xhr.send(formData);
// //     });
// //   },

// //   async detectImage(file) {
// //     if (!file) {
// //       throw new Error("Please select an image first.");
// //     }

// //     const formData = new FormData();
// //     formData.append("image", file);

// //     return request("/api/images/detect", {
// //       method: "POST",
// //       body: formData,
// //     });
// //   },

// //   async getMyImages() {
// //     return request("/api/images/my-images");
// //   },

// //   async getImageById(id) {
// //     if (!id) throw new Error("Image ID is required.");

// //     return request(`/api/images/${encodeURIComponent(id)}`);
// //   },

// //   async deleteImage(id) {
// //     if (!id) throw new Error("Image ID is required.");

// //     return request(`/api/images/${encodeURIComponent(id)}`, {
// //       method: "DELETE",
// //     });
// //   },
// // };




// const API_BASE_URL = "http://localhost:3000";

// // Build complete API URLs.
// function resolveUrl(path) {
//   if (/^https?:\/\//i.test(path)) {
//     return path;
//   }

//   return `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
// }

// // Handle JSON responses and API errors.
// async function handleResponse(response) {
//   const contentType = response.headers.get("content-type") || "";
//   let data = null;

//   if (contentType.includes("application/json")) {
//     data = await response.json();
//   } else {
//     const text = await response.text();
//     data = text || null;
//   }

//   if (!response.ok) {
//     const error = new Error(
//       data?.message ||
//       data?.error ||
//       `Request failed with status ${response.status}`
//     );

//     error.status = response.status;
//     error.data = data;

//     throw error;
//   }

//   return data;
// }

// // Common request function.
// // Cookies are included for JWT cookie authentication.
// async function request(path, options = {}) {
//   const headers = new Headers(options.headers);

//   // Let the browser set the multipart boundary for FormData.
//   if (
//     options.body &&
//     !(options.body instanceof FormData) &&
//     !headers.has("Content-Type")
//   ) {
//     headers.set("Content-Type", "application/json");
//   }

//   let response;

//   try {
//     response = await fetch(resolveUrl(path), {
//       ...options,
//       headers,
//       credentials: "include",
//     });
//   } catch {
//     throw new Error(
//       "Cannot connect to the backend. Check that your Node.js server is running on http://localhost:3000 and that CORS is configured."
//     );
//   }

//   return handleResponse(response);
// }

// export const api = {
//   baseUrl: API_BASE_URL,
//   resolveUrl,

//   // ---------------- SIGNUP ----------------
//   async signup({ name, email, password }) {
//     if (!name?.trim() || !email?.trim() || !password) {
//       throw new Error("Name, email, and password are required.");
//     }

//     return request("/api/auth/signup", {
//       method: "POST",
//       body: JSON.stringify({
//         username: name.trim(),
//         email: email.trim(),
//         password,
//       }),
//     });
//   },

//   // ---------------- LOGIN ----------------
//   async login({ email, password }) {
//     if (!email?.trim() || !password) {
//       throw new Error("Email and password are required.");
//     }

//     return request("/api/auth/login", {
//       method: "POST",
//       body: JSON.stringify({
//         email: email.trim(),
//         password,
//       }),
//     });
//   },

//   // ---------------- PROFILE ----------------
//   async getProfile() {
//     return request("/api/auth/profile", {
//       method: "GET",
//     });
//   },

//   // ---------------- LOGOUT ----------------
//   async logout() {
//     return request("/api/auth/logout", {
//       method: "POST",
//     });
//   },

//   // ---------------- UPLOAD IMAGE ----------------
//   async uploadImage(file, onProgress) {
//     if (!file) {
//       throw new Error("Please select an image first.");
//     }

//     const formData = new FormData();
//     formData.append("image", file);

//     return new Promise((resolve, reject) => {
//       const xhr = new XMLHttpRequest();

//       xhr.open("POST", resolveUrl("/api/images/upload"));
//       xhr.withCredentials = true;

//       if (onProgress) {
//         xhr.upload.addEventListener("progress", (event) => {
//           if (event.lengthComputable) {
//             onProgress(
//               Math.round((event.loaded / event.total) * 100)
//             );
//           }
//         });
//       }

//       xhr.addEventListener("load", () => {
//         let data;

//         try {
//           data = JSON.parse(xhr.responseText);
//         } catch {
//           data = xhr.responseText || null;
//         }

//         if (xhr.status >= 200 && xhr.status < 300) {
//           resolve(data);
//           return;
//         }

//         const error = new Error(
//           data?.message ||
//           data?.error ||
//           `Image upload failed (${xhr.status})`
//         );

//         error.status = xhr.status;
//         error.data = data;

//         reject(error);
//       });

//       xhr.addEventListener("error", () => {
//         reject(
//           new Error("Unable to connect to the backend during image upload.")
//         );
//       });

//       xhr.send(formData);
//     });
//   },

//   // ---------------- DETECT IMAGE ----------------
//   async detectImage(file) {
//     if (!file) {
//       throw new Error("Please select an image first.");
//     }

//     const formData = new FormData();
//     formData.append("image", file);

//     return request("/api/images/detect", {
//       method: "POST",
//       body: formData,
//     });
//   },

//   // ---------------- MY IMAGES ----------------
//   async getMyImages() {
//     return request("/api/images/my-images", {
//       method: "GET",
//     });
//   },

//   // ---------------- GET IMAGE BY ID ----------------
//   async getImageById(id) {
//     if (!id) {
//       throw new Error("Image ID is required.");
//     }

//     return request(
//       `/api/images/${encodeURIComponent(id)}`,
//       {
//         method: "GET",
//       }
//     );
//   },
// };

// export default api;













const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL?.trim() ||
  (import.meta.env.DEV ? "http://localhost:3000" : "")
).replace(/\/+$/, "");

// Build complete API URLs.
function resolveUrl(path) {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  if (!API_BASE_URL) {
    throw new Error("Set VITE_API_BASE_URL and rebuild the frontend.");
  }
  return `${API_BASE_URL}/${path.replace(/^\/+/, "")}`;
}

// Handle JSON responses and API errors.
async function handleResponse(response) {
  const contentType = response.headers.get("content-type") || "";
  let data = null;

  if (contentType.includes("application/json")) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = text || null;
  }

  if (!response.ok) {
    const error = new Error(
      data?.message ||
      data?.error ||
      `Request failed with status ${response.status}`
    );

    error.status = response.status;
    error.data = data;

    throw error;
  }

  return data;
}

// Common request function.
// Cookies are included for JWT cookie authentication.
async function request(path, options = {}) {
  const headers = new Headers(options.headers);

  // Let the browser set the multipart boundary for FormData.
  if (
    options.body &&
    !(options.body instanceof FormData) &&
    !headers.has("Content-Type")
  ) {
    headers.set("Content-Type", "application/json");
  }

  let response;

  const url = resolveUrl(path);
  try {
    response = await fetch(url, {
      ...options,
      headers,
      credentials: "include",
    });
  } catch {
    throw new Error(
      `Cannot reach ${API_BASE_URL}. Check the backend URL, server availability and CORS settings.`
    );
  }

  return handleResponse(response);
}

export const api = {
  baseUrl: API_BASE_URL,
  resolveUrl,

  // ---------------- SIGNUP ----------------
  async signup({ name, email, password }) {
    if (!name?.trim() || !email?.trim() || !password) {
      throw new Error("Name, email, and password are required.");
    }

    return request("/api/auth/signup", {
      method: "POST",
      body: JSON.stringify({
        username: name.trim(),
        email: email.trim(),
        password,
      }),
    });
  },

  // ---------------- LOGIN ----------------
  async login({ email, password }) {
    if (!email?.trim() || !password) {
      throw new Error("Email and password are required.");
    }

    return request("/api/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email: email.trim(),
        password,
      }),
    });
  },

  // ---------------- PROFILE ----------------
  async getProfile() {
    return request("/api/auth/profile", {
      method: "GET",
    });
  },

  // ---------------- LOGOUT ----------------
  async logout() {
    return request("/api/auth/logout", {
      method: "POST",
    });
  },

  // ---------------- UPLOAD IMAGE ----------------
  async uploadImage(file, onProgress) {
    if (!file) {
      throw new Error("Please select an image first.");
    }

    const formData = new FormData();
    formData.append("image", file);

    return new Promise((resolve, reject) => {
      const xhr = new XMLHttpRequest();

      xhr.open("POST", resolveUrl("/api/images/upload"));
      xhr.withCredentials = true;

      if (onProgress) {
        xhr.upload.addEventListener("progress", (event) => {
          if (event.lengthComputable) {
            onProgress(
              Math.round((event.loaded / event.total) * 100)
            );
          }
        });
      }

      xhr.addEventListener("load", () => {
        let data;

        try {
          data = JSON.parse(xhr.responseText);
        } catch {
          data = xhr.responseText || null;
        }

        if (xhr.status >= 200 && xhr.status < 300) {
          resolve(data);
          return;
        }

        const error = new Error(
          data?.message ||
          data?.error ||
          `Image upload failed (${xhr.status})`
        );

        error.status = xhr.status;
        error.data = data;

        reject(error);
      });

      xhr.addEventListener("error", () => {
        reject(
          new Error("Unable to connect to the backend during image upload.")
        );
      });

      xhr.send(formData);
    });
  },

  // ---------------- DETECT IMAGE ----------------
  async detectImage(file) {
    if (!file) {
      throw new Error("Please select an image first.");
    }

    const formData = new FormData();
    formData.append("image", file);

    return request("/api/images/detect", {
      method: "POST",
      body: formData,
    });
  },

  // ---------------- MY IMAGES ----------------
  async getMyImages() {
    return request("/api/images/my-images", {
      method: "GET",
    });
  },

  // ---------------- GET IMAGE BY ID ----------------
  async getImageById(id) {
    if (!id) {
      throw new Error("Image ID is required.");
    }

    return request(
      `/api/images/${encodeURIComponent(id)}`,
      {
        method: "GET",
      }
    );
  },
};

export default api;

