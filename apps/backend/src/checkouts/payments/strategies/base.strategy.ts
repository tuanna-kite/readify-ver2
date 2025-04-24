import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { AxiosRequestConfig } from 'axios';

@Injectable()
export class BaseStrategy {
  constructor(
    protected readonly httpService: HttpService,
  ) {
  }

  async fetcher<T>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response = await this.httpService.axiosRef.request<T>(config);
      return response.data;
    } catch (error) {
      throw new Error(`Error fetching data: ${error}`);
    }
  }
}