import { Component, input, computed, Directive, effect, inject, ViewContainerRef, Injectable, Type } from "@angular/core";
import { FieldTree, SchemaOrSchemaFn } from "@angular/forms/signals";
import { FormUiValue } from "./forms";

export type DynamicConfig<TModel> = {
    id: string;
    type: string;
    label?: string;
    options?: DynamicOption[];
    compareWith?: (left: any, right: any) => boolean;
    getValue?: () => any;
    setValue?: (value: any) => void;
    assign?: SelectAssignMapping[];
    children?: DynamicFormConfig<TModel>[];
    actions?: { (options: { formField?: FieldTree<unknown> }): void }[];
    position?: 'current' | 'before' | 'after';
};

export type DynamicOption = {
    label: string;
    value: unknown;
};

export type SelectAssignMapping = {
    from?: string;
    to: FieldTree<unknown>;
    defaultValue?: unknown;
};

export type DynamicFormConfig<TModel> = DynamicConfig<TModel> & {
    formField?: FieldTree<unknown>;
    formFieldSchema?: (schema: FieldTree<unknown>) => FieldTree<unknown>
};

@Component({
    selector: 'base-field',
    template: '',
})
export class BaseField<TModel> {
    config = input.required<DynamicFormConfig<TModel>>();
    childrenAll = computed(() => this.config().children ?? []);
    children = computed(() => this.childrenAll().filter(c => !c.position || c.position === 'current'));
    childrenBefore = computed(() => this.childrenAll().filter(c => c.position === 'before'));
    childrenAfter = computed(() => this.childrenAll().filter(c => c.position === 'after'));
}

@Component({
    selector: 'base-field',
    template: '',
})
export class BaseFormField<TModel> extends BaseField<TModel> {
    formField = input.required<FieldTree<TModel>>();

    valueEquals(left: any, right: any): boolean {
        const customComparator = this.config?.()?.compareWith;
        if (customComparator) {
            return customComparator(left, right);
        }

        return left === right;
    }
}

@Injectable({ providedIn: 'root' })
export class FieldService {
    components: { name: string, component: Type<unknown>; }[] = [];
}

@Directive({ selector: '[render]' })
export class DynamicRender<TModel> {

    viewContainerRef = inject(ViewContainerRef);
    fieldService = inject(FieldService);
    config = input.required<DynamicFormConfig<TModel>>({ alias: 'render' });
    formField = input<FieldTree<unknown> | undefined>(undefined);

    constructor() {

        effect(() => {
            this.viewContainerRef.clear();
            const component = this.fieldService.components.find(c => c.name === this.config().type)?.component!;

            const instance = this.viewContainerRef.createComponent(component);
            instance.setInput('config', this.config());
            instance.setInput('formField', this.formField() ?? this.config().formField);
        });
    }
}

export const ARRAY_ADD = <TModel>(field: FieldTree<TModel[]>, value: TModel) => {
    field().value.update(items => [
        ...items,
        value
    ]);
};

export const ARRAY_REMOVE = <TModel>(field: FieldTree<TModel[]>, value: TModel) => {
    field().value.update(items => items.filter(i => i !== value));
};

export const SCHEMA_TREE = <TModel>(schema: FieldTree<unknown>): FieldTree<FormUiValue<TModel>> => {
    type newModel = FormUiValue<TModel>;
    return (schema as FieldTree<newModel>);
};