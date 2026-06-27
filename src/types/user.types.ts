import { Role } from "./common.types";

export interface User {
  _id: string;
  name: string;
  email: string;
  role: Role;
}