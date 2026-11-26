import { ArgumentsHost, Catch, HttpStatus, Logger } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { Prisma } from './generated/prisma/client.js';
import { Request, Response } from 'express';

@Catch(Prisma.PrismaClientKnownRequestError)
export class PrismaClientExceptionFilter extends BaseExceptionFilter {
  // 1. Initialize the built-in Logger with the class name as context
  private readonly logger = new Logger(PrismaClientExceptionFilter.name);

  catch(exception: Prisma.PrismaClientKnownRequestError, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const request = ctx.getRequest<Request>();
    const response = ctx.getResponse<Response>();

    const errorResponse = this.buildErrorResponse(exception);

    // 2. Log unhandled (500) errors as 'error' with a full stack trace
    if (!errorResponse) {
      this.logger.error(
        `[${request.method} ${request.url}] Unhandled Prisma Error (${exception.code}): ${exception.message.replace(/\n/g, ' ')}`,
        exception.stack,
      );
      return super.catch(exception, host);
    }

    // 3. Log expected client errors (400, 404, 409) as 'warn' to avoid noise
    this.logger.warn(
      `[${request.method} ${request.url}] Prisma ${exception.code} (${errorResponse.statusCode}): ${exception.message.replace(/\n/g, ' ')}`,
    );

    return response.status(errorResponse.statusCode).json(errorResponse);
  }

  private buildErrorResponse(exception: Prisma.PrismaClientKnownRequestError) {
    switch (exception.code) {
      case 'P2000':
        return {
          statusCode: HttpStatus.BAD_REQUEST,
          message: 'The provided value is too long for this field',
        };

      case 'P2002': {
        const target = exception.meta?.target;
        const field = Array.isArray(target) ? target.join(', ') : target;

        return {
          statusCode: HttpStatus.CONFLICT,
          message: field
            ? `A record with this ${field} already exists`
            : 'A record with these unique details already exists',
        };
      }

      case 'P2025':
        return {
          statusCode: HttpStatus.NOT_FOUND,
          message: 'Record not found',
        };

      default:
        return null;
    }
  }
}
