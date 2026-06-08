import { Component, effect, signal } from '@angular/core';
import { form } from '@angular/forms/signals';
import { ARRAY_ADD, ARRAY_REMOVE, DynamicFormConfig, DynamicRender, SCHEMA_TREE } from './__CORE/base';
import { INITIAL_DATA, NewApp, VALIDATIONS } from './__CORE/data';
import { Child } from './models';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [DynamicRender, JsonPipe],
  templateUrl: './app.html'
})
export class App {

  displayedColumns = ['name', 'lastName', 'actions'];
  data = signal(INITIAL_DATA);
  form = form(this.data, VALIDATIONS);

  fields: DynamicFormConfig<NewApp> = {
    id: 'container',
    type: 'container',
    children: [
      {
        id: 'name',
        label: 'Name',
        type: 'text',
        formField: this.form.name
      },
      {
        id: 'city',
        label: 'City',
        type: 'text',
        formField: this.form.address.city
      },
      {
        id: 'country',
        label: 'Country',
        type: 'text',
        formField: this.form.address.country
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
              () => ARRAY_ADD(this.form.children, { name: '', lastName: '' })
            ]
          },
          {
            id: 'name',
            label: 'name',
            type: 'text',
            formFieldSchema: schema => SCHEMA_TREE<Child>(schema).name
          },
          {
            id: 'lastName',
            label: 'lastName',
            type: 'text',
            formFieldSchema: schema => SCHEMA_TREE<Child>(schema).lastName
          },
          {
            id: 'actions',
            label: '',
            type: 'container',
            formFieldSchema: schema => schema,
            children: [
              {
                id: 'remove',
                label: 'Remove',
                type: 'button',
                actions: [
                  (config) => ARRAY_REMOVE(this.form.children, config.formField!().value())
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