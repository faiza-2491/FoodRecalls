export interface Filter{
    name: string;
    values: string[]
}
export interface AllFilters{
    filters: Filter[];
}

export interface Product{
    recallDate: string;
    agency: string;
    productClass: number;
    brand: string;
    company: string;
    product: string;
    hazard: string;
    hazardType: string;
    allergens: string[];
    reason: string;
    whatToDo: string;
}