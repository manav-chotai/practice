import { Module } from '@nestjs/common';
import { DishesController } from './dishes.controller';
@Module({
  imports: [],
  controllers: [DishesController],
  providers: [],
})
export class AppModule {}
