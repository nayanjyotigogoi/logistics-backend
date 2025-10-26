import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { QueryFailedError } from 'typeorm';
import { ApiResponseDto } from '../dto/api-response.dto';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception.getStatus();

    const errorResponse = exception.getResponse();
    const message =
      typeof errorResponse === 'string'
        ? errorResponse
        : (errorResponse as any).message || 'Internal server error';

    const errors =
      typeof errorResponse === 'object' &&
      Array.isArray((errorResponse as any).message)
        ? (errorResponse as any).message
        : [message];

    const apiResponse = ApiResponseDto.error(message, errors);

    this.logger.error(
      `${request.method} ${request.url} - ${status} - ${message}`,
      exception.stack,
    );

    response.status(status).json(apiResponse);
  }
}

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';
    let errors: string[] = [];

    // Handle HTTP exceptions
    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const errorResponse = exception.getResponse();
      message =
        typeof errorResponse === 'string'
          ? errorResponse
          : (errorResponse as any).message || message;

      if (
        typeof errorResponse === 'object' &&
        Array.isArray((errorResponse as any).message)
      ) {
        errors = (errorResponse as any).message;
      }
    }
    // Handle TypeORM/Database errors
    else if (exception instanceof QueryFailedError) {
      status = HttpStatus.BAD_REQUEST;
      const dbError = exception as any;

      // PostgreSQL error codes
      switch (dbError.code) {
        case '23505': {
          // Unique violation
          message = 'Duplicate entry. Record already exists.';
          const match = dbError.detail?.match(/Key \((.*?)\)=/);
          if (match) {
            errors = [`${match[1]} already exists`];
          } else {
            errors = [dbError.detail || 'Unique constraint violation'];
          }
          break;
        }

        case '23503': {
          // Foreign key violation
          message = 'Invalid reference. Related record does not exist.';
          const fkMatch = dbError.detail?.match(/Key \((.*?)\)=\((.*?)\)/);
          if (fkMatch) {
            errors = [
              `${fkMatch[1]} with value '${fkMatch[2]}' does not exist`,
            ];
          } else {
            errors = [dbError.detail || 'Foreign key constraint violation'];
          }
          break;
        }

        case '23502': {
          // Not null violation
          message = 'Missing required field.';
          const column = dbError.column || 'unknown';
          errors = [`${column} is required and cannot be null`];
          break;
        }

        case '22P02': // Invalid text representation
          message = 'Invalid data format.';
          errors = [dbError.message || 'Invalid input syntax for database'];
          break;

        case '42P01': // Undefined table
          message = 'Database configuration error.';
          errors = ['Table does not exist. Please contact administrator.'];
          break;

        default:
          message = 'Database error occurred.';
          // Extract meaningful error message
          if (dbError.message) {
            const cleanMessage = dbError.message
              .replace(/^error: /i, '')
              .replace(/\n/g, ' ')
              .trim();
            errors = [cleanMessage];
          } else {
            errors = ['An error occurred while processing your request'];
          }
      }

      this.logger.error(
        `Database Error: ${dbError.code} - ${message}`,
        JSON.stringify({
          query: dbError.query,
          parameters: dbError.parameters,
          detail: dbError.detail,
        }),
      );
    }
    // Handle standard JavaScript errors
    else if (exception instanceof Error) {
      message = exception.message || message;
      errors = [exception.message];

      this.logger.error(
        `${request.method} ${request.url} - ${status} - ${message}`,
        exception.stack,
      );
    }
    // Handle unknown errors
    else {
      this.logger.error(
        `${request.method} ${request.url} - ${status} - Unknown error`,
        JSON.stringify(exception),
      );
      errors = ['An unexpected error occurred'];
    }

    const apiResponse = ApiResponseDto.error(message, errors);

    response.status(status).json(apiResponse);
  }
}
