import { Controller, Post, Body } from '@nestjs/common';
import { CountService } from './count.service';

@Controller('count')
export class CountController {
  constructor(private readonly countService: CountService) {}

  @Post()
  count(@Body('items') items: any[]) {
    const count = this.countService.countItems(items);
    return { count };
  }
}