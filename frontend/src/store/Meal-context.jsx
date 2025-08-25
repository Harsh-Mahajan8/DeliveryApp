import { useEffect } from "react";
import { useState } from "react";
import { createContext } from "react";

export const MealCtx = createContext({
  Meal: null,
});

export function MealContextProvider({ children }) {
  const [Meals, setMeals] = useState();
  useEffect(() => {
    async function loadMeals() {
      const MealData = await fetch("http://localhost:3000/meals");
      const MealsJSON = await MealData.json();
      setMeals(MealsJSON);
    }
    loadMeals();
  }, []);
  const contextValue = {
    Meals,
  };
  return <MealCtx value={contextValue}>{children}</MealCtx>;
}
