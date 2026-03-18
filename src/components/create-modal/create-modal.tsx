import { useEffect, useState } from "react";
import { useFoodDataMutate } from "../../hooks/useFoodDataMutate";

import "./modal.css";

interface InputProps {
  label: string;
  value: string | number;
  updateValue(value: string): void;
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
      />
    </>
  );
};

export function CreateModal({ closeModal }: ModalProps) {
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  const { mutate, isSuccess, isPending } = useFoodDataMutate();

  const submit = () => {
    const numericPrice = Number(price);

    if (!title.trim() || numericPrice <= 0 || !image.trim()) {
      setError("Por favor, preencha todos os campos corretamente.");
      return;
    }

    setError("");

    const foodData = {
      title,
      price: numericPrice,
      image,
    };

    mutate(foodData);
  };

  useEffect(() => {
    if (!isSuccess) return;
    closeModal();
  }, [isSuccess, closeModal]);

  return (
    <div className="modal-overlay">
      <div className="modal-body">
        <button className="close-button" onClick={closeModal}>
          ×
        </button>

        <h2>Cadastre um novo item no cardápio</h2>

        {error && <p className="error-message">{error}</p>}

        <form
          className="input-container"
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
        >
          <Input label="title" value={title} updateValue={setTitle} />

          <Input
            label="price"
            value={price}
            updateValue={(value) => {
              if (/^\d*\.?\d*$/.test(value)) {
                setPrice(value);
              }
            }}
          />

          <Input label="image" value={image} updateValue={setImage} />

          <button type="submit" className="btn-secondary">
            {isPending ? "Salvando..." : "Salvar"}
          </button>
        </form>
      </div>
    </div>
  );
}