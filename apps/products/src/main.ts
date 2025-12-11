import { PRODUCTS_PACKAGE_NAME } from '@nestjs-microservice-nx-monorepo-grpc/proto/products';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    AppModule,
    {
      transport: Transport.GRPC,
      options: {
        package: PRODUCTS_PACKAGE_NAME, // "products"
        protoPath: join(process.cwd(), 'proto/src/lib/products.proto'),
        url: '0.0.0.0:50051',
      },
    }
  );

  await app.listen();
  Logger.log('🚀 Products microservice is running on gRPC');
}

bootstrap();
