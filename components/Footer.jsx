import Image from "next/image";

export default function Footer() {
  return (
    <footer className="text-center mx-10 mt-15 mb-3 flex justify-between items-center">
        <Image src="/logo.png" alt="Logo" width={50} height={50} />
        <p className="text-sm text-gray-400">Copyright © 2024.All rights reserved.</p>
    </footer>
  )
}
