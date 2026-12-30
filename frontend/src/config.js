export const DASHBOARD_URL = (
  process.env.REACT_APP_DASHBOARD_URL || "http://localhost:3001"
).replace(/\/+$/, "");

export const SIGNUP_URL = `${DASHBOARD_URL}?mode=signup`;
export const LOGIN_URL = `${DASHBOARD_URL}?mode=login`;
