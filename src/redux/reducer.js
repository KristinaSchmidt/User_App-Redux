import { SET_FILTER } from "./actions";

const initialState = {
    users: [
        {id:1, name: "Liana"},
        {id:2, name: "Maxim"},
        {id:3, name: "Kristina"},
        {id:4, name: "Marina"},
        {id:5, name: "Johann"},
        {id:6, name: "Tatyana"},
        {id:7, name: "Alexander"},
    ] ,
    filter:"",
};

const userReducer = (state= initialState, action) => {
    switch (action.type) {
        case SET_FILTER:
            return {...state, filter:action.payload};
        default:
        return state;
    }
}

export default userReducer; 