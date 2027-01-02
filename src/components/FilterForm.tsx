import { useState, useEffect } from "react";
import type { AllFilters, Filter } from "../types";

function FilterForm(){
    const [filters, setFilters] = useState <Filter[] | null>(null);
    const[error, setError] = useState<string | null>(null);

    // fetching all filters from filters.json and loading them onto filters state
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

    // returns a form of filters for the user to sort the data
    return (
        <>
            {error ? <p>{error}</p> :
                <form>
                    {filters?.map((filter: Filter)=>(
                        <section>
                            <label htmlFor = {filter.name}>{filter.name}</label>
                            <select id = {filter.name} name = {filter.name}>
                                {filter.values.map((value:string)=>(
                                    <option value = {value}>{value}</option>
                                ))}
                            </select>
                        </section>
                    ))}
                    <button type = "submit">Set Filter</button>
                </form>
            }
        </>
    )
}
export default FilterForm