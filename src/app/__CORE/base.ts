import { Component, input, computed, Directive, effect, inject, ViewContainerRef, Injectable } from "@angular/core";
import { FieldTree, SchemaOrSchemaFn } from "@angular/forms/signals";

export type DynamicConfig<TModel> = {
    id: string;
    type: string;
    label?: string;
    children?: DynamicFormConfig<TModel>[];
};

export type DynamicFormConfig<TModel> = DynamicConfig<TModel> & {
    formField?: FieldTree<TModel>;
    schemaOrOptions?: SchemaOrSchemaFn<TModel>;
    read?: (schema: any) => any
};

@Component({
    selector: 'base-field',
    template: '',
})
export class BaseField<TModel> {
    protected config = input.required<DynamicFormConfig<TModel>>();
    protected children = computed(() => this.config().children ?? []);
}

@Component({
    selector: 'base-field',
    template: '',
})
export class BaseFormField<TModel> extends BaseField<TModel> {
    protected formField = input.required<FieldTree<TModel>>();
}

@Injectable({ providedIn: 'root' })
export class FieldService {
    components: { name: string, component: any; }[] = [];
}

@Directive({ selector: '[render]' })
export class DynamicRender<TModel> {

    viewContainerRef = inject(ViewContainerRef);
    fieldService = inject(FieldService);
    config = input.required<DynamicFormConfig<TModel>>({ alias: 'render' });
    formField = input<undefined | FieldTree<TModel>>(undefined);

    constructor() {

        effect(() => {
            this.viewContainerRef.clear();
            const component = this.fieldService.components.find(c => c.name === this.config().type)?.component;

            const instance = this.viewContainerRef.createComponent(component);
            instance.setInput('config', this.config());
            instance.setInput('formField', this.formField() ?? this.config().formField);
        });
    }
}