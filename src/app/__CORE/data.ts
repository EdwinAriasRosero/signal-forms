import { applyEach, minLength, required, SchemaOrSchemaFn, validateTree } from "@angular/forms/signals";
import { AppForm } from "../models";
import { FormUiValue } from "./forms";

export type NewApp = FormUiValue<AppForm>;

export const INITIAL_DATA: NewApp = {
    address: {
        city: 'Bogota',
        country: 'Colombia',
    },
    id: '',
    lovid: 'mx',
    lovValue: 'Mexico',
    megacountry: { lovid: 'us', value: 'United States' },
    name: 'def',
    children: [
        {
            name: 'Edwin',
            lastName: 'Arias',
        },
    ],
};

export const VALIDATIONS: SchemaOrSchemaFn<NewApp> = (schema) => {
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
    });
};