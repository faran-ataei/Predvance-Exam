"use client";
import Card from "@/components/Card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useParams } from "next/navigation";
import React from "react";
import { useDispatch, useSelector } from "react-redux";

export default function page() {
  const dispatch = useDispatch();
  const params = useParams();
  const { lesson } = params;

  const [lessonDetail, setLessonDetail] = React.useState(
    useSelector((state) => state.lessons.lessons).filter(
      (item) => item._id === lesson
    )[0]
  );

  function handleClick() {
    dispatch({ type: "lessons/setLessonForBuy", payload: lessonDetail });
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mx-18 my-10">
        <Image
          src={lessonDetail.image}
          alt={lessonDetail.name}
          width={700}
          height={700}
          className="rounded-lg relative left-10"
        />
        <div className="flex flex-col gap-4">
          <h1 className="text-4xl font-bold">{lessonDetail.name}</h1>
          <p className="text-sm text-gray-500">{lessonDetail.type}</p>
          <p>{lessonDetail.description}</p>
          {useSelector((state) => state.lessons.lessonForBuy).some(
            (lesson) => lesson._id === lessonDetail._id
          ) ? (
            <div>
              <p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-red-600 inline mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m9.75 9.75 4.5 4.5m0-4.5-4.5 4.5M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                  />
                </svg>
                Not Eligible For Instant Delivery
              </p>
              <p className="text-3xl">$ {lessonDetail.price}</p>
              <Button variant="cta" className="w-45 mt-4" disabled>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  />
                </svg>
                Add To Cart
              </Button>
            </div>
          ) : (
            <div>
              <p>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6 text-green-400 inline mr-2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
                Eligible For Instant Delivery
              </p>
              <p className="text-3xl">$ {lessonDetail.price}</p>
              <Button variant="cta" className="w-45 mt-4" onClick={handleClick}>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="size-6"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                  />
                </svg>
                Add To Cart
              </Button>
            </div>
          )}
        </div>
      </div>
      <div>
        <p className="text-2xl font-bold mx-18 my-10">Similar Products</p>
        <section className="grid grid-cols-4 gap-6 mx-18 my-10">
          {useSelector((state) => state.lessons.lessons)
            .filter((item) => item.type === lessonDetail.type)
            .map((item) => (
              <Card key={item._id} lesson={item} />
            ))}
        </section>
      </div>
    </>
  );
}
