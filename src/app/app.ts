import { Component, computed, effect, signal } from '@angular/core';
import { applyEach, FieldTree, form, FormField, minLength, required, validateTree } from '@angular/forms/signals';
import { MatTableModule } from '@angular/material/table';
import { FormUiValue } from './__CORE/forms';
import { AppForm, Child } from './models';

type NewApp = FormUiValue<AppForm>;
const INITIAL_DATA: NewApp = {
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
};

@Component({
  selector: 'app-root',
  imports: [FormField, MatTableModule],
  templateUrl: './app.html'
})
export class App {

  protected readonly displayedColumns = ['name', 'lastName', 'actions'];

  public readonly data = signal(INITIAL_DATA);

  public readonly form = form(this.data, schema => {
    required(schema.name);
    applyEach(schema.children, item => {
      required(item.name);
      required(item.lastName);
    })
    minLength(schema.children, 2);
    validateTree(schema.children, (ctx) => {

      const names = ctx.value().map(x => x.name);
      const currentNames = names.length;
      const distinctNames = Array.from(new Set(names)).length;

      if (currentNames !== distinctNames) {
        return {
          kind: 'repeated',
          message: 'Name is repeated',
          fieldTree: ctx.fieldTree[0].name
        };
      }

      return null;
    })
  });

  protected readonly childrenFields = computed(() =>
    this.form.children().value().map((_, index) => this.form.children[index])
  );

  protected readonly trackChildField = (_: number, childField: unknown) => childField;

  add() {
    this.form.children().value.update(items => [
      ...items,
      { lastName: '', name: '' }
    ]);
  }

  remove(item: Child) {
    this.form.children().value.update(items => items.filter(i => i !== item));
  }

  constructor() {
    effect(() => {
      console.log(this.form().value());
    });
  }
}