import { Controller, Get, Render } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get('/idx')
  @Render('index')
  getIndex() {
    return { name: 'tit' };
  }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
