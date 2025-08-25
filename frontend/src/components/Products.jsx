import Card from "./Card";
import { MealCtx } from "../store/Meal-context";
import { useContext } from "react";
function Products() {
  const { Meals } = useContext(MealCtx);
  return (
    <ul className="flex flex-wrap justify-content-center container">
      {Meals &&
        Meals.map((meal) => (
          <li key={meal.id} className=" h-[540px]">
            <Card data={meal} />
          </li>
        ))}
    </ul>
  );
}

export default Products;
