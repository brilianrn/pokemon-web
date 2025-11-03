import type { AxiosRequestConfig } from "axios";

export interface RequestAPI {
  get: (payload: {
    endpoint: string;
    queryParam?: object;
    config?: AxiosRequestConfig;
    isNextApi?: boolean;
  }) => Promise<ResponseREST<any>>;
}

export type ResponseCode =
  | 200
  | 201
  | 400
  | 401
  | 402
  | 403
  | 404
  | 408
  | 429
  | 500;

export interface ResponseREST<T extends Partial<object> | undefined | void> {
  code: ResponseCode;
  message: string;
  data?: T;
}

export interface IUseCaseInfiniteScroll<T extends object> {
  data?: T;
  prevPage: number;
}

export type IQueryParams = {
  limit: number;
  take?: number;
  page: number;
  search?: string;
  isDropdown?: boolean;
  sortBy?: string;
  ascDesc?: "asc" | "desc";
};

export interface ConfigService {
  Authorization: string;
  [key: string]: string | number | object | boolean;
}
