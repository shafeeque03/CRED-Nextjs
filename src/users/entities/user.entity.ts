import { BaseEntity } from '../../common/entities/base.entity';

export class User extends BaseEntity {
  name: string;
  email: string;
  role: string;
}
