import { createContext } from "react";
// CHANGE 1: Import 'influencers' instead of 'doctors'
import { influencers } from "../assets/assets"; 
export const AppContext = createContext()

const AppContextProvider = (props)=>{

    const currencySymbol = '$'

    const value = {
        // CHANGE 2: Pass 'influencers' in the context value
        influencers,
        currencySymbol

    }
    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}

export default AppContextProvider