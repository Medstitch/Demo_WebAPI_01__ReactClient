import { useActionState } from "react";
import * as productService from "./../../Services/Product.service";

const initialState = {

};

export default function ProductAddForm() {

    const addAction = async (state, formData) => {
        // Récup des données du form
        const productToAdd = Object.fromEntries(formData.entries());

        try {
            //Appel le service pour faire la requête
            const result = await productService.addProduct(productToAdd);

            // Modification du state après la requête
            return {
                message: `Nouveau produit ajouté avec l'id ${result.id}`
            };
        } catch {

            // Modification du state après l'échec de la requête
            return {
                message : `Erreur lors de l'ajout du produit !`
            };
        }
    };
    const [state, handleAdd, isPending] = useActionState(addAction, initialState);

    return (
        <>
            <h2>Ajouter un nouveau produit</h2>
            <form action={handleAdd}>
                <div>
                    <label htmlFor="p-name">Nom du produit * :</label>
                    <input id="p-name" type="text" name="name" required />
                </div>
                <div>
                    <label htmlFor="p-desc">Description :</label>
                    <input id="p-desc" type="text" name="description" />
                </div>
                <div>
                    <label htmlFor="p-price">prix * :</label>
                    <input id="p-price" type="number" name="price" required />
                </div>
                <div>
                    <button type="submit">Ajouter le produit</button>
                </div>
            </form>
            {state.message && (
                <p>{state.message}</p>
            )}
        </>
    )
};