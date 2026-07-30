import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  ParseIntPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Get()
  getAllProducts(@Query() query) {
    return this.productsService.getAll(query);
  }

  @Get('/:id')
  getProductById(@Param('id', ParseIntPipe) id: number) {
    return this.productsService.getById(id);
  }

  @Post()
  createProduct(@Body() body) {
    return this.productsService.create(body);
  }

  @Delete('/:id')
  deleteProductById(
    @Param('id', ParseIntPipe) id: number,
    @Headers() headers,
  ) {
    return this.productsService.delete(id, headers);
  }

  @Put('/:id')
  updateProductById(
    @Param('id', ParseIntPipe) id: number,
    @Body() body,
  ) {
    return this.productsService.update(id, body);
  }
}