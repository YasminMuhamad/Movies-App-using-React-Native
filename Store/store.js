import { configureStore, createSlice } from "@reduxjs/toolkit";
import en from "../Local/en";
import ar from "../Local/ar";

const langSlice = createSlice({
    name: "handlingLang",
    initialState:{
        lang: "EN",
        content: en
    },
    reducers: {
        toggleLang: (state) => {
            if(state.lang === "EN"){
                state.lang = "AR"
                state.content = ar
            }else{
                state.lang = "EN"
                state.content = en
            }
        }
    }
})

const themeSlice = createSlice({
    name: "handlingTheme",
    initialState:{
        theme: "light"
    },
    reducers: {
        toggleTheme: (state) => {
            if(state.theme === "light"){
                state.theme = "dark"
            }else{
                state.theme = "light"
            }
        }
    }
})

const favSlice = createSlice({
  name: "handlingFavs",
  initialState: {
    favList: [],
  },
  reducers: {
    toggleFavs: (state, action) => {
      const movie = action.payload;
      const index = state.favList.findIndex((m) => m.id === movie.id);
      if (index >= 0) {
        // remove if already exists
        state.favList.splice(index, 1);
      } else {
        // add to favorites
        state.favList.push(movie);
      }
    },
  },
});

export const {toggleLang} = langSlice.actions;
export const {toggleTheme} = themeSlice.actions;
export const {toggleFavs} = favSlice.actions;

const storeToolKit = configureStore({
    reducer: {
        langReducer: langSlice.reducer,
        themeReducer: themeSlice.reducer,
        favsReducer: favSlice.reducer
    }
})

export default storeToolKit