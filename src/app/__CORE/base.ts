import { Component, input, computed, Directive, effect, inject, ViewContainerRef, Injectable } from "@angular/core";
import { Field, SchemaOrSchemaFn } from "@angular/forms/signals";

export type DynamicConfig<TModel> = {
    id: string;
    type: string;
    label?: string;
    formField?: Field<TModel>;
    schemaOrOptions?: SchemaOrSchemaFn<TModel>;
    children?: DynamicConfig<TModel>[];
    read?: (schema: any) => any
};

@Component({
    selector: 'base-field',
    template: '',
})
export class BaseField<TModel> {
    protected config = input.required<DynamicConfig<TModel>>();
    protected formField = input.required<Field<TModel>>();
    protected children = computed(() => this.config().children ?? []);
}

@Injectable({ providedIn: 'root' })
export class FieldService {
    components: { name: string, component: any; }[] = [];
}

@Directive({ selector: '[render]' })
export class DynamicRender<TModel> {

    viewContainerRef = inject(ViewContainerRef);
    fieldService = inject(FieldService);
    config = input.required<DynamicConfig<TModel>>({ alias: 'render' });
    formField = input<undefined | Field<TModel>>(undefined);

    constructor() {

        effect(() => {
            this.viewContainerRef.clear();
            const component = this.fieldService.components.find(c => c.name === this.config().type)?.component;

            const instance = this.viewContainerRef.createComponent(component);
            instance.setInput('config', this.config());
            instance.setInput('formField', this.formField());
        });
    }
}