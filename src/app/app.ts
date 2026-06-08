import { Component, effect, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { MatTableModule } from '@angular/material/table';
import { FormUiValue } from './__CORE/forms';
import { AppForm } from './models';
import { DynamicFormConfig, DynamicRender } from './__CORE/base';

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
  imports: [MatTableModule, DynamicRender, FormField],
  templateUrl: './app.html'
})
export class App {

  protected readonly displayedColumns = ['name', 'lastName', 'actions'];

  public readonly data = signal(INITIAL_DATA);

  public readonly form = form(this.data, schema => {
    // required(schema.name);
    // applyEach(schema.children, item => {
    //   required(item.name);
    //   required(item.lastName);
    // })
    // minLength(schema.children, 2);
    // validateTree(schema.children, (ctx) => {

    //   const names = ctx.value().map(x => x.name);
    //   const currentNames = names.length;
    //   const distinctNames = Array.from(new Set(names)).length;

    //   if (currentNames !== distinctNames) {
    //     return {
    //       kind: 'repeated',
    //       message: 'Name is repeated',
    //       fieldTree: ctx.fieldTree[0].name
    //     };
    //   }

    //   return null;
    // })

    // validate(schema, ctx => {

    // })
  });

  config: DynamicFormConfig<string> = {
    id: 'name',
    type: 'text',
    formField: this.form.name,
    // schemaOrOptions: schema => {
    //   required(schema);
    // }
  };

  tableConfig: DynamicFormConfig<{ name: string; lastName: string; }[]> = {
    id: 'table',
    type: 'table',
    formField: this.form.children,
    children: [
      {
        id: 'name',
        label: 'name',
        type: 'text',
        read: schema => schema.name
      },
      {
        id: 'lastName',
        label: 'lastName',
        type: 'text',
        read: schema => schema.lastName
      }
    ]
  }

  constructor() {
    effect(() => {
      console.log(this.form().value());
      console.log(this.form().errors());
    });
  }
}