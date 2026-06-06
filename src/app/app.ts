import { Component, computed, effect, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { MatTableModule } from '@angular/material/table';
import { FormUiValue } from './__CORE/forms';
import { AppForm } from './models';

type NewApp = FormUiValue<AppForm>;

@Component({
  selector: 'app-root',
  imports: [FormField, MatTableModule],
  templateUrl: './app.html'
})
export class App {
  protected readonly title = signal('forms');

  protected readonly displayedColumns = ['name', 'lastName'];

  public readonly data = signal<NewApp>({
    address: {
      city: '',
      country: '',
    },
    id: '',
    name: '',
    children: [
      {
        name: '',
        lastName: '',
      },
    ],
  });

  public readonly form = form(this.data);

  protected readonly childrenFields = computed(() =>
    this.form.children().value().map((_, index) => this.form.children[index])
  );

  protected readonly trackChildField = (_: number, childField: unknown) => childField;

  add() {
    console.log('adding new item')
    this.form.children().value.update(items => [
      ...items,
      { lastName: '', name: '' }
    ]);
  }

  constructor() {
    effect(() => {
      console.log(this.form().value());
    });
  }
}