import type { AxiosInstance, AxiosRequestConfig } from "axios";
import axios from "axios";
import { serializeParam } from "../serialize";
import type { RequestAPI } from "./types";

export class RestAPI implements RequestAPI {
  private http: AxiosInstance;
  private httpDefault: AxiosInstance = axios.create({
    timeout: parseInt("60000"),
  });

  constructor(http?: AxiosInstance, token?: string) {
    this.http = http ?? this.httpDefault;
    if (token) {
      this.http.defaults.headers.common["Authorization"] = token;
    }
  }

  async get<T extends Partial<object>>({
    endpoint,
    config,
    queryParam,
  }: {
    endpoint: string;
    queryParam?: object;
    config?: AxiosRequestConfig;
  }): Promise<T> {
    try {
      let url = endpoint;

      if (queryParam && Object.keys(queryParam).length > 0) {
        url = url + "?" + serializeParam(queryParam);
      }

      const res = await this.http.get(url, {
        ...config,
        baseURL: config?.baseURL,
      });

      return res.data;
    } catch (error: unknown) {
      return error as T;
    }
  }
}
