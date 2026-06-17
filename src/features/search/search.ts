import { Component, inject } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Dictonary } from '../../shared/services/dictonary';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-search',
  imports: [MatFormFieldModule, MatInputModule],
  templateUrl: './search.html',
})
export class Search {
  private readonly dictonary = inject(Dictonary);

  public search(word: string): void {
    this.dictonary.search(word).pipe(takeUntilDestroyed()).subscribe();
  }
}
