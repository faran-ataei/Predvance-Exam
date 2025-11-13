"use client";
import Image from "next/image";
import Link from "next/link";
import { useSelector } from "react-redux";

export default function Header() {

	return (
		<div className="bg-header h-12 flex items-center justify-around">
			<div className="container mx-auto">
				<div className="flex items-center justify-between">
					<div className="flex items-center">
						<Link href="/" className="flex items-center gap-2">
							<Image src="/logo.png" alt="logo" width={50} height={50} />
							<p className="md:text-2xl max-md:text-xl font-bold">
								Software Courses
							</p>
						</Link>
					</div>
				</div>
			</div>
			<div className="flex items-center mx-auto">
				<Link href="/shopping-classes/list">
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
							d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007ZM8.625 10.5a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm7.5 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z"
						/>
					</svg>
				</Link>
				<div className="absolute top-1 right-17 bg-green-500 text-white size-5 rounded-full flex items-center justify-center">
					<p className="text-sm">
						{useSelector((state) => state.lessons.lessonForBuy.length)}
					</p>
				</div>
				<Image
					src="/avatar.png"
					alt="avatar"
					width={40}
					height={40}
					className="rounded-full ml-4 bg-purple-700"
				/>
			</div>
		</div>
	);
}
