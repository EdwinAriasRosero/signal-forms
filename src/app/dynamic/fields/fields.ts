import { Component, computed } from '@angular/core';
import { Field, FieldTree, FormField } from '@angular/forms/signals';
import { MatTableModule } from '@angular/material/table';
import { BaseFormField, DynamicFormConfig, DynamicRender } from '../../__CORE/base';

@Component({
  selector: 'text-field',
  imports: [FormField],
  template: 'Field: <input type="text" [formField]="formField()!">',
})
export class TextField extends BaseFormField<string> { }


@Component({
  selector: 'table-field',
  imports: [MatTableModule, DynamicRender],
  template: `

  <div>

    <button type="button" (click)="add()">Add</button>
  
    <table mat-table [dataSource]="childrenFields()" [trackBy]="trackChildField" class="mat-elevation-z8">

      @for (child of children(); track child) {
        <ng-container [matColumnDef]="child.id">
          <th mat-header-cell *matHeaderCellDef>
            {{ child.label }}
          </th>
          
          <td mat-cell *matCellDef="let childField">
            <ng-template [render]="child" [formField]="child?.read(childField)" />
          </td>
        </ng-container>
      }

      <ng-container matColumnDef="actions">
          <th mat-header-cell *matHeaderCellDef></th>

          <td mat-cell *matCellDef="let childField">
              <button type="button" (click)="remove(childField().value())">Remove</button>
          </td>
      </ng-container>
      
      <tr mat-header-row *matHeaderRowDef="displayedColumns()"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns();"></tr>
    </table>
  </div>
  `
})
export class TableField<TModel extends any> extends BaseFormField<TModel[]> {

  displayedColumns = computed(() => [...this.children().map(c => c.id), 'actions']);

  childrenFields = computed(() => {
    const field = this.formField()();
    const fieldTree = field.fieldTree as FieldTree<TModel[]>;
    return field.value().map((_, index) => fieldTree[index])
  });

  trackChildField = (_: number, childField: unknown) => childField;

  add() {

    const newField: any = Object.fromEntries(
      this.children().map((config) => [config.id, ''])
    );

    this.formField()().value.update(items => [
      ...items,
      newField
    ]);
  }

  remove(item: TModel) {
    this.formField()().value.update(items => items.filter(i => i !== item));
  }
}

