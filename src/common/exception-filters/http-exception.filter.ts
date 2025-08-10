/* eslint-disable @typescript-eslint/no-unsafe-assignment */

import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
} from '@nestjs/common';
import { APIResponse } from '../types/APIResponse';
import { Response } from 'express';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const httpStatus = exception.getStatus();

    const errorMessage = exception.getResponse()['message']
      ? exception.getResponse()['message']
      : exception.message || 'Internal Server Error';

    const error = exception.getResponse() || exception.getResponse()['error'];

    const body: APIResponse = {
      success: false,
      message: errorMessage,
      data: null,
      error,
    };
    response.status(httpStatus).json(body);
  }
}
