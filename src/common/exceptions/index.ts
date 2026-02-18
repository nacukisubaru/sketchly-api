import { HttpException, HttpStatus } from '@nestjs/common';

import { AppErrorName } from '../constants/errors';

interface AppExceptionOptions {
  cause?: unknown;
  description?: string;
}

export class AppException extends HttpException {
  readonly originalError?: Error;

  readonly description?: string;

  constructor(
    message: string = AppErrorName.BAD_REQUEST,
    status = HttpStatus.BAD_REQUEST,
    options: AppExceptionOptions = {},
  ) {
    super({ statusCode: status, message, ...(options.description && { description: options.description }) }, status);

    this.description = options.description;

    const { cause } = options;

    if (cause instanceof Error) {
      this.originalError = cause;
    } else if (typeof cause === 'string') {
      this.originalError = new Error(cause);
    } else if (cause) {
      this.originalError = new Error(JSON.stringify(cause));
    }
  }
}
