import { useEffect, useState } from "react";
import { useFoodDataMutate } from "../../hooks/useFoodDataMutate";
import type { FoodData } from "../../interface/FoodData";

import "./modal.css";

interface InputProps {
  label: string;
  value: string | number;
  updateValue(value: any): void;
  type?: string;
}

interface ModalProps {
  closeModal(): void;
}

const Input = ({ label, value, updateValue, type = "text" }: InputProps) => {
  return (
    <>
      <label>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(event) => updateValue(event.target.value)}
      ></input>
    </>
  );
};

export function CreateModal({ closeModal }: ModalProps) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const [error, setError] = useState("");
  const { mutate, isSuccess, isLoading } = useFoodDataMutate();

  const submit = () => {
    if (!title.trim() || price <= 0 || !image.trim()) {
      setError("Por favor, preencha todos os campos corretamente.");
      return;
    }
    setError("");
    const foodData: FoodData = {
      title,
      price,
      image,
    };
    mutate(foodData);
  };

  useEffect(() => {
    if (!isSuccess) return;
    closeModal();
  }, [isSuccess]);

  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <button className="close-button" onClick={closeModal}>
          x
        </button>
        <h2>Cadastre um novo item no cardápio</h2>
        {error && <p className="error-message">{error}</p>}
        <form className="input-container">
          <Input label="title" value={title} updateValue={setTitle} />
          <Input
            label="price"
            value={price}
              updateValue={(value) => {
                // só permite números e vazio
                if (/^\d*\.?\d*$/.test(value)) {
                setPrice(value);
                }
            }}
            type="number"
          />
          <Input label="image" value={image} updateValue={setImage} />
        </form>
        <button onClick={submit} className="btn-secondary">
          {isLoading ? "Salvando..." : "Salvar"}
        </button>
      </div>
    </div>
  );
}
