import { useState, useEffect } from "react";
import type { AllFilters, Product, Filter } from "../types";

function RecentRecalls(){
    const [filters, setFilters] = useState <Filter[] | null>(null);
    const[error, setError] = useState<string | null>(null);

    useEffect(()=>{
        let ignore = false;
        async function loadFilters(){
            try{
                let response = await fetch("/filters.json");
                if (!response.ok) throw new Error("error loading filters");
                if (!ignore){
                    let temp:AllFilters = await response.json();
                    setFilters(temp.filters);
                }
            } catch (error: any){
                setError(error);
            }
        }
        loadFilters();
        return () => {ignore = true};
    },[]);

    return (
        <>
            {error ? <p>{error}</p> :
                <form>
                    {filters?.map((filter: Filter)=>(
                        <select id = {filter.name} name = {filter.name}>
                            {filter.values.map((value:string)=>(
                                <option value = {value}>{value}</option>
                            ))}
                        </select>
                    ))}
                </form>
            }
            
        </>
    )
}
export default RecentRecalls