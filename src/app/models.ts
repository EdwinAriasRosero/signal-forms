export class Child {
    name?: string;
    lastName?: string;
}

export class AppForm {
    id?: string;
    name?: string;
    address?: {
        city?: string;
        country?: string;
    };
    children?: Child[];
}
