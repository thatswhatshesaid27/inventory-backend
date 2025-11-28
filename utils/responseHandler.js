// utils/responseHandler.js
export function success(data, message = "OK") {
  return { success: true, message, data };
}

export function error(message = "Something went wrong", code = 500) {
  return { success: false, message, code };
}
