import { Component, effect, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { MatTableModule } from '@angular/material/table';
import { DynamicFormConfig, DynamicRender } from './__CORE/base';
import { INITIAL_DATA, VALIDATIONS } from './__CORE/data';
import { ADD_TO_ARRAY, REMOVE_FROM_ARRAY } from './dynamic/fields/fields';

@Component({
  selector: 'app-root',
  imports: [MatTableModule, DynamicRender],
  templateUrl: './app.html'
})
export class App {

  protected readonly displayedColumns = ['name', 'lastName', 'actions'];

  public readonly data = signal(INITIAL_DATA);
  public readonly form = form(this.data, VALIDATIONS);

  fields: DynamicFormConfig<any> = {
    id: 'container',
    type: 'container',
    children: [
      {
        id: 'name',
        type: 'text',
        formField: this.form.name
      },


      {
        id: 'table',
        type: 'table',
        formField: this.form.children,
        children: [
          {
            id: 'add',
            label: 'Add',
            type: 'button',
            position: 'before',
            actions: [
              () => ADD_TO_ARRAY(this.form.children, { name: '', lastName: '' })
            ]
          },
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
          },
          {
            id: 'actions',
            label: '',
            type: 'container',
            read: schema => schema,
            children: [
              {
                id: 'remove',
                label: 'Remove',
                type: 'button',
                actions: [
                  (config) => REMOVE_FROM_ARRAY(this.form.children, config.formField!().value())
                ]
              },
            ]
          }
        ]
      }
    ]
  }

  constructor() {
    effect(() => {
      console.log(this.form().value());
    });
  }
}