import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  @Post()
  create(@Body() createProductDto: CreateProductDto) {
    return this.productsService.create(createProductDto);
  }

  // ✅ GET /products (all + search)
  @Get()
  findAll(
    @Query('keyword') keyword?: string,
    @Query('minPrice') minPrice?: number,
    @Query('maxPrice') maxPrice?: number,
    @Query('color') color?: string,
    @Query('sort') sort?: 'asc' | 'desc',
  ) {
    return this.productsService.search({
      keyword,
      minPrice,
      maxPrice,
      color,
      sort,
    });
  }

  @Get(':id') 

  findOne(@Param('id') id: string) { 

    return this.productsService.findOne(id); 

  } 

 

  @Patch(':id') 

  update(@Param('id') id: string, @Body() updateProductDto: UpdateProductDto) { 
    return this.productsService.update(id, updateProductDto); 
  } 

  @Delete(':id') 
  remove(@Param('id') id: string) { 
    return this.productsService.remove(id); 
  } 
  
}
