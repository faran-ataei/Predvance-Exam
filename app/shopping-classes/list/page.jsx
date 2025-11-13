"use client";
import { deleteLessonForBuy } from "@/redux/slicers/lessons.slicer";
import Image from "next/image";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";

const RemoveIcon = ({ onClick }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className="size-5 cursor-pointer text-gray-400 hover:text-red-500 transition-colors"
    onClick={onClick}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M6 18L18 6M6 6l12 12"
    />
  </svg>
);

export default function page() {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.lessons.lessonForBuy);

  const total = cartItems.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  const handleRemove = (lessonId) => {
    dispatch(deleteLessonForBuy(lessonId));
    console.log(`Dispatch remove action for ID: ${lessonId}`);
  };
  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <p className="text-4xl font-bold text-center mt-10 text-white">
        Your Cart
      </p>

      <div className="mt-12 space-y-6">
        {cartItems.length === 0 ? (
          <div className="text-center text-gray-400 py-20">
            Your cart is empty.
          </div>
        ) : (
          cartItems.map((item) => (
            <div
              key={item._id}
              className="flex justify-between items-start py-4"
            >
              <div className="flex gap-6 items-center">
                <div className="relative w-[120px] h-[70px]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    style={{ objectFit: "cover" }}
                    className="rounded-md"
                  />
                </div>

                <div>
                  <p className="font-semibold text-lg text-white">
                    {item.name}
                  </p>
                  <p className="text-sm text-gray-400">{item.type}</p>
                  <p className="text-base font-bold mt-1 text-white">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
              <RemoveIcon onClick={() => handleRemove(item._id)} />
            </div>
          ))
        )}
      </div>

      {cartItems.length > 0 && (
        <>
          <div className="border-t border-white-700 mt-8 mb-4"></div>

          <div className="flex justify-between items-center mt-6">
            <span className="text-xl font-bold text-white">Total</span>
            <div className="flex flex-col items-end">
              <span className="text-xl font-bold mb-4 text-white">
                ${total}
              </span>

              <Button variant="cta" className="w-[150px] text-lg py-2">
                Checkout
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
