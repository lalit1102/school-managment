import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { ApiResponse } from "@/types/common.types";
import type { LoginPayload, RegisterRequest, User, MeResponse } from "@/types/auth.types";

export const authApi = createApi({
  reducerPath: "authApi",
  baseQuery: fetchBaseQuery({ baseUrl: "/api/auth", credentials: "include" }),
  endpoints: (builder) => ({
    login: builder.mutation<User, LoginPayload>({
      query: (body) => ({ url: "/login", method: "POST", body }),
      transformResponse: (response: ApiResponse<{ user: User }>) => response.data?.user as User,
    }),
    register: builder.mutation<User, RegisterRequest>({
      query: (body) => ({ url: "/register", method: "POST", body }),
      transformResponse: (response: ApiResponse<{ user: User }>) => response.data?.user as User,
    }),
    me: builder.query<User | null, void>({
      query: () => ({ url: "/me", method: "GET" }),
      transformResponse: (response: MeResponse) => response.data?.user ?? null,
      keepUnusedDataFor: 60,
    }),
    logout: builder.mutation<ApiResponse<{}>, void>({
      query: () => ({ url: "/logout", method: "POST" }),
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useMeQuery, useLogoutMutation } = authApi;
