import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ApiResponseDto } from '../dto/api-response.dto';

@Injectable()
export class TransformResponseInterceptor<T>
  implements NestInterceptor<T, ApiResponseDto<T>>
{
  intercept(
    context: ExecutionContext,
    next: CallHandler,
  ): Observable<ApiResponseDto<T>> {
    return next.handle().pipe(
      map((data) => {
        // If data is already in ApiResponseDto format, return as is
        if (data && typeof data === 'object' && 'success' in data) {
          return data as ApiResponseDto<T>;
        }

        // If data is null or undefined, return success with no data
        if (data === null || data === undefined) {
          return ApiResponseDto.success(
            null,
            'Operation completed successfully',
          );
        }

        // If data has a nested structure like { success, data, message }
        // This handles responses from services that already wrap their data
        if (
          data &&
          typeof data === 'object' &&
          'data' in data &&
          'success' in data
        ) {
          return {
            success: data.success,
            message: data.message || 'Success',
            data: data.data,
            meta: data.meta,
          } as ApiResponseDto<T>;
        }

        // Wrap raw data in standard format
        return ApiResponseDto.success(data, 'Operation completed successfully');
      }),
    );
  }
}
