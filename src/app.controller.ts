import { Controller, DefaultValuePipe, Get, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/wishlist')
  getWishlistByLang(@Query('lang', new DefaultValuePipe('ge')) lang: string) {
    return this.appService.getWishlistByLang(lang);
  }
}