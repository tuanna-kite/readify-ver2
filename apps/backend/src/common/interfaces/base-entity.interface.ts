export interface IBaseEntity {
  id: string | number;
  createdAt: Date;
  updatedAt: Date;
}

export interface ISoftDeletableEntity extends IBaseEntity {
  deletedAt?: Date | null;
}
