export class Child {
    name?: string;
    lastName?: string;
}

export class AppForm {
    id?: string;
    lovid?: string;
    lovValue?: string;
    name?: string;
    address?: {
        city?: string;
        country?: string;
    };
    children?: Child[];
    megacountry?: { lovid: string; value: string };
}
