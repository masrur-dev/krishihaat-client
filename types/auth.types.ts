export type UserRole = "user" | "operator" | "admin";

export type RegistrationRole = Exclude<UserRole, "admin">;

export interface LoginInput {
  email: string;
  password: string;
}

interface BaseRegistrationInput {
  name: string;
  email: string;
  password: string;
  phone: string;
  district: string;
}

export interface BuyerRegistrationInput
  extends BaseRegistrationInput {
  role: "user";
}

export interface OperatorRegistrationInput
  extends BaseRegistrationInput {
  role: "operator";
  farmName: string;
}

export type RegistrationInput =
  | BuyerRegistrationInput
  | OperatorRegistrationInput;