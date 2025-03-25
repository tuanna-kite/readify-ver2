import { ArgumentMetadata, PipeTransform } from '@nestjs/common';

export class PaginationParamsPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata): any {
    return undefined;
  }
}
