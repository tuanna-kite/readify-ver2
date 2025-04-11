import { FindOptionsWhere } from 'typeorm';
import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
} from 'class-validator';
import { Type } from '@nestjs/common';
import { EntityExistValidator } from './entity-exist.validator';

export function IsEntity(
  options: {
    entity: Type;
    conditionOrFactory?:
      | ((args: ValidationArguments) => FindOptionsWhere<any>)
      | FindOptionsWhere<any>;
  },
  validationOptions?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isEntity',
      target: object.constructor,
      propertyName: propertyName,
      constraints: [options.entity, options.conditionOrFactory],
      options: validationOptions,
      validator: EntityExistValidator,
    });
  };
}
