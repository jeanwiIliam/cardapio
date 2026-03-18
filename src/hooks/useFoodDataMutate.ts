import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios, { type AxiosPromise } from "axios";
import type { FoodData } from "../interface/FoodData";

export type FoodInput = {
  title: string;
  price: number;
  image: string;
};

const API_URL = import.meta.env.VITE_API_URL;

const postData = async (data: FoodInput): AxiosPromise<FoodData> => {
  return axios.post(`${API_URL}/food`, data);
};

export function useFoodDataMutate() {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: postData,
    retry: 2,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["food-data"] });
    },
  });

  return mutation;
}