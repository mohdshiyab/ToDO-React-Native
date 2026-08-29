import { Priority, Category } from "../types";

// Configure this per environment. Android emulator cannot reach the host machine's
// localhost directly - it must use the special alias 10.0.2.2, which routes to the
// host's loopback interface. A physical device on the same Wi-Fi network should use
// the host machine's LAN IP instead (e.g. http://192.168.1.23:5000/api).
export const API_BASE_URL = "http://10.0.2.2:5000/api";

export const PRIORITY_OPTIONS: Priority[] = [
  Priority.LOW,
  Priority.MEDIUM,
  Priority.HIGH,
  Priority.URGENT,
];

export const CATEGORY_OPTIONS: Category[] = [
  Category.WORK,
  Category.PERSONAL,
  Category.STUDY,
  Category.SHOPPING,
  Category.HEALTH,
  Category.OTHER,
];

export const AUTH_TOKEN_KEY = "taskflow_auth_token";
export const AUTH_USER_KEY = "taskflow_auth_user";
