import { Controller } from '@nestjs/common';
import { Observable } from 'rxjs';
import {
  ProductRequest,
  ProductResponse,
  ProductsServiceControllerMethods,
} from './../../../../types/proto/products';

@Controller('product')
@ProductsServiceControllerMethods()
export class ProductController implements ProductsServiceController {
  getProduct(
    request: ProductRequest
  ): Promise<ProductResponse> | Observable<ProductResponse> | ProductResponse {
    return {
      productId: 12,
      name: 'Laptop',
      price: 1500,
    };
  }
}
