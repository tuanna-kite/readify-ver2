export class RepositoryException extends Error {
  constructor(
    message: string,
    public readonly entity: string,
  ) {
    super(message);
    this.name = 'RepositoryException';
  }
}

export class EntityNotFoundException extends RepositoryException {
  constructor(entity: string, field: string = 'id', id: string | number) {
    super(`${entity} with ${field} ${id} not found`, entity);
    this.name = 'EntityNotFoundException';
  }
}

export class EntityCreationException extends RepositoryException {
  constructor(entity: string, error?: Error) {
    const message = error
      ? `Failed to create ${entity}: ${error.message}`
      : `Failed to create ${entity}`;
    super(message, entity);
    this.name = 'EntityCreationException';
    this.stack = error?.stack;
  }
}

export class EntityUpdateException extends RepositoryException {
  constructor(entity: string, id: string | number, error?: Error) {
    const message = error
      ? `Failed to update ${entity} with id ${id}: ${error.message}`
      : `Failed to update ${entity} with id ${id}`;
    super(message, entity);
    this.name = 'EntityUpdateException';
    this.stack = error?.stack;
  }
}

export class EntityDeletionException extends RepositoryException {
  constructor(entity: string, id: string | number, error?: Error) {
    const message = error
      ? `Failed to delete ${entity} with id ${id}: ${error.message}`
      : `Failed to delete ${entity} with id ${id}`;
    super(message, entity);
    this.name = 'EntityDeletionException';
    this.stack = error?.stack;
  }
}
