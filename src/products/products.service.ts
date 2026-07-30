import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';

@Injectable()
export class ProductsService {
  products = [
    { id: 1, name: 'milk', description: 'fresh milk', price: 5 },
    { id: 2, name: 'bread', description: 'white bread', price: 400 },
    { id: 3, name: 'cheese', description: 'georgian cheese', price: 15 },
    { id: 4, name: 'bread', description: 'brown bread', price: 400 },
  ];

  
  getAll(query: any) {
    const { id, name, description, price, page, limit } = query;
    let data = this.products;

    if (id) data = data.filter((el) => el.id === Number(id));
    if (name) data = data.filter((el) => el.name.toLowerCase().includes(name.toLowerCase()));
    if (description) data = data.filter((el) => el.description.toLowerCase().includes(description.toLowerCase()));
    if (price) data = data.filter((el) => el.price === Number(price));

   
    const pageNum = Number(page) || 1;
    const limitNum = Number(limit) || 10;
    const startIndex = (pageNum - 1) * limitNum;
    const endIndex = pageNum * limitNum;

    const paginatedData = data.slice(startIndex, endIndex);

    return {
      total: data.length,
      page: pageNum,
      limit: limitNum,
      data: paginatedData,
    };
  }

  
  getById(id: number) {
    const product = this.products.find((el) => el.id === id);
    if (!product) throw new BadRequestException('Product not found');
    return product;
  }

  
  create(body: any) {
    const lastId = this.products[this.products.length - 1]?.id || 0;
    const newProduct = {
      id: lastId + 1,
      name: body.name,
      description: body.description,
      price: Number(body.price),
    };
    this.products.push(newProduct);
    return newProduct;
  }

  
  delete(id: number, headers: any) {
    if (!headers || headers.password !== 'secret') {
      throw new BadRequestException('Wrong or missing password in headers');
    }

    const index = this.products.findIndex((el) => el.id === id);
    if (index === -1) throw new NotFoundException('Product not found');

    const [deletedProduct] = this.products.splice(index, 1);
    return deletedProduct;
  }

  
  update(id: number, body: any) {
    const index = this.products.findIndex((el) => el.id === id);
    if (index === -1) throw new NotFoundException('Product not found');

    this.products[index] = {
      ...this.products[index],
      name: body.name ?? this.products[index].name,
      description: body.description ?? this.products[index].description,
      price: body.price ? Number(body.price) : this.products[index].price,
    };

    return this.products[index];
  }
}