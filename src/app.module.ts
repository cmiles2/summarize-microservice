import { Module } from '@nestjs/common';
import { CountModule } from './count/count.module';
import { SummaryModule } from './summary/summary.module';

@Module({
  imports: [CountModule, SummaryModule],
})
export class AppModule {}

