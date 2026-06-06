export type FormUiValue<T> =
    NonNullable<T> extends string ? string :
    NonNullable<T> extends number ? number | null :
    NonNullable<T> extends boolean ? boolean :
    NonNullable<T> extends Date ? Date | null :
    NonNullable<T> extends Array<infer Item> ? FormUiValue<Item>[] :
    NonNullable<T> extends object ? {
        [Key in keyof NonNullable<T>]-?: FormUiValue<NonNullable<T>[Key]>
    } :
    T;