import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'filter' })
export class FilterPipe implements PipeTransform {

  // Filters an array of items by matching searchText against item.name
  transform(items: any[], searchText: string): any[] {
    if (!items)      return [];
    if (!searchText) return items;

    searchText = searchText.toLowerCase();

    return items.filter(item =>
      item.name.toLowerCase().includes(searchText)
    );
  }
}
