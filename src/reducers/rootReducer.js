import themeReducer from "@/reducers/themeReducer"
import travelReducer from "@/reducers/travelReducer"

const rootReducer = (state, action)=> {
    return(
        {
            travel: travelReducer(state.travel, action),
            theme: themeReducer(state.theme, action),

            
        }
        
    )
}

export default rootReducer;