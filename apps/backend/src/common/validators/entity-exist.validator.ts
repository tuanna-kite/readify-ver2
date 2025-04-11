import {
  ValidationArguments,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { Injectable, Type } from '@nestjs/common';
import { InjectEntityManager } from '@nestjs/typeorm';
import { EntityManager, FindOptionsWhere } from 'typeorm';

type ConditionFactory<T = any> = (
  args: ValidationArguments,
) => FindOptionsWhere<T>;

interface MyValidationArguments extends ValidationArguments {
  constraints: [Type, (ConditionFactory | FindOptionsWhere<any>)?];
}

@ValidatorConstraint({ name: 'EntityExistValidator', async: true })
@Injectable()
export class EntityExistValidator implements ValidatorConstraintInterface {
  constructor(
    @InjectEntityManager()
    private readonly entityManager: EntityManager,
  ) {}

  async validate(value: any, args: MyValidationArguments) {
    if (!value) return true;

    const [EntityClass, conditionOrFactory] = args.constraints;

    if (!EntityClass) {
      throw new Error('Missing entity class in constraints');
    }
    const repository = this.entityManager.getRepository(EntityClass);

    const where: FindOptionsWhere<any> =
      typeof conditionOrFactory === 'function'
        ? conditionOrFactory(args)
        : (conditionOrFactory ?? { id: value });

    return await repository.exists({ where });
  }

  defaultMessage(args: MyValidationArguments) {
    const [EntityClass] = args.constraints;
    return `${EntityClass.name} with given condition does not exist`;
  }
}
