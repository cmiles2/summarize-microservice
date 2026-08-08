import { Injectable } from '@nestjs/common';

@Injectable()
export class SummaryService {
  summarize(items: any[]) {
    if (!Array.isArray(items)) {
      throw new Error('Input must be an array');
    }

    const totalCount = items.length;

    const categories = [...new Set(items.map(i => i.category))].sort();

    const summary: Record<string, number> = {};

    for (const item of items) {
      summary[item.category] = (summary[item.category] ?? 0) + 1;
    }

    return {
      totalCount,
      categories,
      summary
    };
  }
}
