"use client";

import Image from "next/image";
import { useCartStore } from "@/store/useCartStore";

type ProductType = {
  id: string | number;   
  name: string;
  price: number;
  images: string[];
  description: string;
};

const SinglDetil = ({ id, name, price, images, description }: ProductType) => {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart({
      id,
      title: name,   // store'ga mos bo‘lishi uchun (agar store’da title bo‘lsa)
      price,
      image: images?.[0],
    });
  };

  return (
    <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="flex gap-4 mb-4">
        <div className="flex flex-col gap-4">
          {images?.map((el) => (
            <div className="relative w-26 h-35" key={el}>
              <Image
                fill
                src={`https://api.spicezgold.com/download/${el}`}
                alt={el}
                className="object-center rounded-lg"
              />
            </div>
          ))}
        </div>

        <div className="relative w-150 h-150 bg-gray-200">
          <Image
            fill
            src={`https://api.spicezgold.com/download/${images?.[0]}`}
            alt={name}
            className="object-contain rounded-lg"
          />
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold mb-4">{name}</h1>
        <p className="text-xl text-gray-700 mb-4">${price}</p>
        <p className="text-gray-600">{description}</p>

        <button
          className="bg-blue-500 text-white w-full mt-4 px-4 py-2 rounded-md hover:bg-blue-600 transition-colors"
          onClick={handleAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default SinglDetil;
