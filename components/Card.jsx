import Link from "next/link";
import React from "react";

export default function Card({ lesson }) {
  return (
    <Link href={`/${lesson._id}`}>
      <div className="rounded-lg overflow-hidden shadow-lg bg-header">
        <img
          src={lesson.image}
          alt={lesson.title}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-lg font-semibold mb-2 overflow-hidden truncate">
            {lesson.name}
          </h3>
          <div className="flex items-center justify-between">
            <span className="flex items-center text-gray-500">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="size-6"
              >
                <path
                  fillRule="evenodd"
                  d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"
                  clipRule="evenodd"
                />
              </svg>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-6 -ml-3 mr-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>

              {lesson.type}
            </span>
            <span>${lesson.price}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
