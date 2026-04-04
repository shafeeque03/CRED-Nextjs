import { Injectable } from '@nestjs/common';
import { UsersService } from '../users/users.service';
import { ProductsService } from '../products/products.service';

@Injectable()
export class ReportsService {
  constructor(
    private readonly usersService: UsersService,
    private readonly productsService: ProductsService,
  ) {}

  generateReport() {
    const users = this.usersService.findAll();
    const products = this.productsService.findAll();

    const totalUsers = users.length;
    const totalProducts = products.length;

    const totalStock = products.reduce((sum, product) => sum + (product.stock || 0), 0);
    const totalValue = products.reduce(
      (sum, product) => sum + (product.price || 0) * (product.stock || 0),
      0,
    );

    const categories = [...new Set(products.map((p) => p.category))];

    return {
      summary: `Currently managing ${totalUsers} users and ${totalProducts} products across ${categories.length} categories.`,
      stats: {
        totalUsers,
        totalProducts,
        totalStock,
        totalValue: parseFloat(totalValue.toFixed(2)),
      },
      inventoryDetails: {
        categories,
        mostStockedProduct: products.length > 0 
          ? products.reduce((prev, current) => (prev.stock > current.stock ? prev : current)).name 
          : 'N/A',
      },
      generatedAt: new Date(),
    };
  }
}
