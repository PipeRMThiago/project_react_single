import { createContext, useState, useEffect } from "react";

export const FavoritesContext = createContext(null);

/**
 * 
 * Se crea el provºer ( el que se encarga de pasar el contexto al children) para la lista de favoritos
 * 
 */

export function FavoritesProvider({children}){
    const [favorites,setFavorites] = useState(()=>{

        // Recuperamos desde favoritos
        const favList = localStorage.getItem("favoritos");
        return favList ? JSON.parse(favList) : [];
    });

//Guardamos en favoritos cuando cambien    
    useEffect(()=>{
        localStorage.setItem(
            "favoritos",
            JSON.stringify(favorites)
        );
    }, [favorites]);


    //comprobamos si un elemento esta en favoritos

    const isFavorite=(alpha_3)=>{
        return favorites.some(country => country.codes.alpha_3 === alpha_3);
    };
    
    //Guardamos en favoritos

    const addFavorite=(country)=>{
        setFavorites(prev =>{
            if(prev.some(fav => fav.codes.alpha_3 === country.codes.alpha_3)){
                return prev;
            }

            return [...prev, country];
        });
    };


    //eliminar pelicula

    const removeFavorite = (alpha_3) => {
        setFavorites (prev => 
            prev.filter(country => country.codes.alpha_3 !== alpha_3)
        );
    } ;

    //toggle

    const toggleFavorite = (country) => {
        if (isFavorite(country.codes.alpha_3)) {
            removeFavorite(country.codes.alpha_3);
        } else {
            addFavorite(country);
        }
    };
    return (
        <FavoritesContext
        value={{
            favorites,
            addFavorite,
            removeFavorite, 
            toggleFavorite, 
            isFavorite
        }}
        >
            {children}
        </FavoritesContext>
    );

}



