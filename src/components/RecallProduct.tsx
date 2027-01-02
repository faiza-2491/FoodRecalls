import type { Product } from "../types"
function RecallProduct({recallDate, agency, productClass, brand, company, product, hazard, hazardType, allergens, reason, whatToDo}: Product){
    return (
        <>
            <div>
                <section>
                    <h3>{agency}</h3>
                    <h3>Class: {productClass}</h3>
                    <h3>Recall Date: {recallDate}</h3>
                </section>
                <section>
                    <h3>Brand: {brand}</h3>
                    <h3>Company: {company}</h3>
                </section>
                <section>
                    <p>Product(s): {product}</p>
                    <div>
                        <p>Hazard: {hazard}</p>
                        <p>Hazard Type: {hazardType}</p>
                    </div>
                </section>
                <section>
                    <p>Allergens: </p>
                    <ul>
                        {allergens.length === 0 ? <li>none</li> : allergens.map((allergen)=> <li>{allergen}</li>)}
                    </ul>
                </section>
                <section>
                    <p>Reason: {reason}</p>
                    <p>What actions to take: {whatToDo}</p>
                </section>
            </div>
        </>
    )
}

export default RecallProduct