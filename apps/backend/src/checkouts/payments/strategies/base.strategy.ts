import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig } from 'axios';

@Injectable()
export abstract class BaseStrategy {
  protected constructor(protected readonly httpService: HttpService) {}

  async fetcher<T>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.httpService.axiosRef.request<T>(config);
      if (response.status !== 200) {
        throw new Error(`Request failed with status code ${response.status}`);
      }
      return this.handleResponse(response.data) as T;
    } catch (error) {
      throw new Error(`Error fetching data: ${error}`);
    }
  }

  abstract handleResponse(response: any): any;
}
