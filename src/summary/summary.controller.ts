import { Controller, Get, Post, Body } from '@nestjs/common';
import { SummaryService } from './summary.service';
import { SummaryDto } from './summary.dto';

@Controller('summary')
export class SummaryController {
  constructor(private readonly summaryService: SummaryService) {}

  @Get()
  info() {
    return {
      message: "POST to /summary with { items: [...] } to get category totals"
    };
  }

  @Post()
  summarize(@Body() dto: SummaryDto) {
    return this.summaryService.summarize(dto.items);
  }
}