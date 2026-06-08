import { Component, computed } from '@angular/core';
import { FormField } from '@angular/forms/signals';
import { MatTableModule } from '@angular/material/table';
import { BaseFormField, DynamicRender } from './base';

@Component({
  selector: 'text-field',
  styles: [':host { display: block; }'],
  imports: [FormField],
  template: '{{ config().label }}: <input type="text" [formField]="formField()!">',
})
export class TextField extends BaseFormField<string> { }


@Component({
  selector: 'container-field',
  imports: [DynamicRender],
  template: `
    @for (child of childrenAll(); track child.id) {
     <ng-template [render]="child" [formField]="this.formField()" />
    }
  `
})
export class ContainerField extends BaseFormField<string> { }


@Component({
  selector: 'button-field',
  template: '<button (click)="invokeActions()">{{ config().label }} </button>',
})
export class ButtonField extends BaseFormField<string> {

  invokeActions() {
    this.config().actions?.forEach(action => {
      action({ formField: this.formField() })
    });
  }
}


@Component({
  selector: 'table-field',
  imports: [MatTableModule, DynamicRender],
  template: `
  <div>
    @for (child of childrenBefore(); track child.id) {
     <ng-template [render]="child" [formField]="formField()" />
    }

    <table mat-table [dataSource]="childrenFields()" [trackBy]="trackChildField" class="mat-elevation-z8">

      @for (child of children(); track child) {
        <ng-container [matColumnDef]="child.id">
          <th mat-header-cell *matHeaderCellDef>
            {{ child.label }}
          </th>
          
          <td mat-cell *matCellDef="let childField">
            <ng-template [render]="child" [formField]="child?.formFieldSchema(childField)" />
          </td>
        </ng-container>
      }
      
      <tr mat-header-row *matHeaderRowDef="displayedColumns()"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns();"></tr>
    </table>
  </div>
  `
})
export class TableField<TModel> extends BaseFormField<TModel[]> {

  displayedColumns = computed(() => this.children().map(c => c.id));

  childrenFields = computed(() => {
    const fieldTree = this.formField();
    return fieldTree().value().map((_, index) => fieldTree[index])
  });

  trackChildField = (_: number, childField: unknown) => childField;
}