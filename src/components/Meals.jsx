import { useState, useEffect } from "react";
import MealItem from "./MealItem";
import useHttp from "../hooks/useHttp";
import ErrorPage from "./Error";

const requestConfig = {}

export default function Meals() {
    const {
        data: loadedMeals,
        isLoading,
        error
    } = useHttp('http://localhost:3000/meals', requestConfig, [])

    if (isLoading) {
        return <p className="center">Fetching meals......</p>
    }

    if (error) {
       return <ErrorPage title="Failed to fetch meal" message={error} />
    }

    return <ul id="meals">
        {loadedMeals.map((meal) => (
            <MealItem key={meal.id} meal={meal} />
        ))}
    </ul>
}