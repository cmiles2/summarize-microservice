import { Injectable } from '@nestjs/common';

@Injectable()
export class CountService {
  countItems(items: any[]): number {
    if (!Array.isArray(items)) {
      throw new Error('Input must be an array');
    }
    return items.length;
  }
}
