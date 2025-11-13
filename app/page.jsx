"use client";
import Card from "@/components/Card";
import { Button } from "@/components/ui/button";
import { getData } from "@/util/fetchAPI";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export default function Home() {
  const dispatch = useDispatch();
  useEffect(() => {
    const data = getData(`${process.env.NEXT_PUBLIC_FETCH_URL}/lessons`);
    data.then((res) => {
      dispatch({ type: "lessons/setLessons", payload: res });
    });
  }, []);
  return (
    <>
      <section className="bg-header h-80 flex flex-col justify-center items-center gap-6">
        <p className="text-4xl text-green-600 font-bold">All Your Digital Products Is One Click Away</p>
        <p>Start Exploring State of the Art Assets Now!</p>
        <section className="flex gap-4">
          <Button variant="cta" className="w-45">Get Started</Button>
          <Button variant="outline" className="w-45">Learn More</Button>
        </section>
      </section>
	
	<section className="mx-18 my-8">
	  <h2 className="text-2xl font-bold mb-4">Brand New</h2>

	  <section className="grid grid-cols-4 gap-6">
		{useSelector((state) => state.lessons.lessons).map((lesson) => (
		  <Card key={lesson._id} lesson={lesson} />
		))}

	  </section>
	</section>
    </>
  );
}
