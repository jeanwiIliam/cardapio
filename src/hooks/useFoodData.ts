import { useQuery } from "@tanstack/react-query";
import axios, { type AxiosPromise } from "axios"
import { type FoodData } from '../interface/FoodData';

const API_URL = import.meta.env.VITE_API_URL;

const fetchData = async (): AxiosPromise<FoodData[]> => {
    const response = axios.get(API_URL + '/food');
    return response;
}

export function useFoodData(){
    const query = useQuery({
        queryFn: fetchData,
        queryKey: ['food-data'],
        retry: 2
    })

    return {
        ...query,
        data: query.data?.data
    }
}