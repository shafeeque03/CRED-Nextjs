import { BaseEntity } from '../../common/entities/base.entity';

export class Product extends BaseEntity {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category: string;
}
