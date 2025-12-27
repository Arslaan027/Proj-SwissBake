import getToken from "./getToken";
import toast from "react-hot-toast";


const BASE_URL = "http://localhost:9000/api/v1/";

export async function postData(url = "", data = {}, token, method = "POST") {
  // Default options are marked with *

  const response = await fetch(url, {
    method: method, // *GET, POST, PUT, DELETE, etc.`
    mode: "cors", // no-cors, *cors, same-origin
    cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
    credentials: "same-origin", // include, *same-origin, omit
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
      // 'Content-Type': 'application/x-www-form-urlencoded',
    },
    redirect: "follow", // manual, *follow, error
    referrerPolicy: "no-referrer", // no-referrer, *no-referrer-when-downgrade, origin, origin-when-cross-origin, same-origin, strict-origin, strict-origin-when-cross-origin, unsafe-url
    body: JSON.stringify(data), // body data type must match "Content-Type" header
  });
  //   return response.json(); // parses JSON response into native JavaScript objects
  return response; // parses JSON response into native JavaScript objects
}

export async function getData(url = "", token) {
  // Default options are marked with *
  const response = await fetch(url, {
    method: "GET", // *GET, POST, PUT, DELETE, etc.
    mode: "cors", // no-cors, *cors, same-origin
    cache: "no-cache", // *default, no-cache, reload, force-cache, only-if-cached
    credentials: "include", // include, *same-origin, omit
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + token,
      // 'Content-Type': 'application/x-www-form-urlencoded',
    },
    redirect: "follow", // manual, *follow, error
    referrerPolicy: "no-referrer", // no-referrer, *no-referrer-when-downgrade, origin, origin-when-cross-origin, same-origin, strict-origin, strict-origin-when-cross-origin, unsafe-url
    // body: JSON.stringify(data), // body data type must match "Content-Type" header
  });
  //   return response.json(); // parses JSON response into native JavaScript objects
  return response; // parses JSON response into native JavaScript objects
}

export const downloadFile = ({ data, fileName, fileType }) => {
  const blob = new Blob([data], { type: fileType });
  const a = document.createElement("a");
  a.download = fileName;
  a.href = window.URL.createObjectURL(blob);
  const clickEvt = new MouseEvent("click", {
    view: window,
    bubbles: true,
    cancelable: true,
  });
  a.dispatchEvent(clickEvt);
  a.remove();
};

export function convertPowerSymbol(inputString) {
  const regex = /\^(\d)/g;
  console.log(inputString);
  if (inputString) {
    return inputString.replace(regex, (_, exponent) => {
      const superscriptMap = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];

      return superscriptMap[exponent] || `^${exponent}`;
    });
  }
}

export const getCountryStateCityAccessToken = () => {
  fetch("https://www.universal-tutorial.com/api/getaccesstoken", {
    headers: {
      "Content-Type": "application/json",
      "api-token":
        "aoVJHQKryyLhR8Wrx38Xyw4wqDUn99fG6yFGR620F-rMot7s1b_vqA35Wkdjzftu-b8",
      "user-email": "sheharyarsmadil@gmail.com",
      // 'Content-Type': 'application/x-www-form-urlencoded',
    },
  })
    .then((res) => res.json())
    .then((res) => {
      console.log({ getCountryStateCityAccessToken: res });
      localStorage.setItem("cscAccessToken", res?.auth_token);
    });
};

export const validateEmail = (email) => {
  if (
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/.test(
      email
    )
  )
    return true;
  return false;
};

export function timeAgo(timestamp) {
  const currentTime = new Date();
  const providedTime = new Date(timestamp);

  // Calculate time difference in milliseconds
  const timeDifference = currentTime - providedTime;

  // Time calculations
  const seconds = Math.floor(timeDifference / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const months = Math.floor(days / 30);
  const years = Math.floor(months / 12);

  if (seconds < 60) {
    return seconds <= 1 ? "a second ago" : `${seconds} seconds ago`;
  } else if (minutes < 60) {
    return minutes === 1 ? "a minute ago" : `${minutes} minutes ago`;
  } else if (hours < 24) {
    return hours === 1 ? "an hour ago" : `${hours} hours ago`;
  } else if (days < 30) {
    return days === 1 ? "a day ago" : `${days} days ago`;
  } else if (months < 12) {
    return months === 1 ? "a month ago" : `${months} months ago`;
  } else {
    return years === 1 ? "a year ago" : `${years} years ago`;
  }
}

export function addHours(hours) {
  // Current timestamp in milliseconds
  const nowMs = Date.now();
  // Compute milliseconds to add
  const msToAdd = hours * 60 * 60 * 1000;
  // Create and return new Date
  return new Date(nowMs + msToAdd);
}

// common function to deal with calling CRUD
export const apiFetch = async (url, method = "GET", data = null) => {
  try {
    const token = getToken();
    const isFormData = data instanceof FormData;

    const headers = {
      Authorization: `Bearer ${token}`,
    };

    // Only set Content-Type for JSON
    if (!isFormData) {
      headers["Content-Type"] = "application/json";
    }

    const options = {
      method,
      headers,
    };

    if (data) {
      options.body = isFormData ? data : JSON.stringify(data);
    }

    const response = await fetch(`${BASE_URL}${url}`, options);

    if (!response.ok) {
      const errorData = await response.json();
      console.log({ error: errorData, url, data });
      toast.error(errorData.error || errorData.message);

      if (errorData.message?.includes("Authentication Invalid")) {
        localStorage.removeItem("token");
        window.location.reload();
      }

      return errorData;
    }

    if (method !== "DELETE") {
      const responseData = await response.json();
      console.log(`Response data from ${url}:`, responseData);
      return {...responseData,success:true};
    }

    return true;
  } catch (error) {
    console.error({ url, data, method, error });
    toast.error("Something went wrong!");
    return { success: false, error };
  }
};

export const snakeCaseToTitleCase = (text) => {
  return text.split("_").join(" ");
};

// Example usage:
