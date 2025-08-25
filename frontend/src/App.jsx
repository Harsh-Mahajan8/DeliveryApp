import Header from "./components/Header";
import Products from "./components/Products";
import { MealContextProvider } from "./store/Meal-context";

function App() {
  return (
    <MealContextProvider>
      <Header />
      <Products />
    </MealContextProvider>
  );
}

export default App;
