import { useState, useEffect } from "react";
import type { AllFilters, Product, Filter } from "../types";
import FilterForm from "./FilterForm";
import RecallProduct from "./RecallProduct";

function RecentRecalls(){
    const [allRecalls, setAllRecalls] = useState<Product[] | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;
        async function loadRecalls(){ 
            try {
                let response = await fetch("https://dailyfoodrecalls.com/api/recalls-latest.json");
                if (!response.ok) throw new Error("Error fetching food recall data");
                if (!ignore){
                    let recallData = await response.json();
                    console.log(recallData);
                    let temp: Product[] = (recallData.recalls ?? []).map((recall: any) => (
                        {   
                            recallDate: recall.recallInitiated, 
                            agency: recall.agency, 
                            productClass: recall.class, 
                            brand: recall.brand, 
                            company: recall.company,
                            product: recall.product, 
                            hazard: recall.hazard, 
                            hazardType: recall.hazardType,
                            allergens: recall.allergens, 
                            reason: recall.reason, 
                            whatToDo: recall.whatToDo 
                        }
                    ));
                    console.log(temp);
                    setAllRecalls(temp);
                }
            } catch (error:any){
                setError(error);
            }
        }
        loadRecalls();

        return () => {ignore = true}
    }, [])

    return (
        <>
            <FilterForm />
            {error ? <p>{error}</p> : allRecalls?.map((recall) => (
                <RecallProduct key = {recall.company} recallDate={recall.recallDate} agency = {recall.agency} productClass = {recall.productClass} brand = {recall.brand} company = {recall.company} product = {recall.product} hazard = {recall.hazard} hazardType = {recall.hazardType} allergens = {recall.allergens} reason = {recall.reason} whatToDo = {recall.whatToDo} /> 
            ))}
        </>
    )
}
export default RecentRecalls