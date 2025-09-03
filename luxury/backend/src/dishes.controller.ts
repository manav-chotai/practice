import { Controller, Get } from '@nestjs/common';
@Controller('dishes')
export class DishesController {
  @Get()
  findAll() {
    return [
      { id: 1, name: 'Signature Saffron Risotto', price: 1200, veg: true },
      { id: 2, name: 'Truffle Butter Lobster', price: 2400, veg: false }
    ];
  }
}
