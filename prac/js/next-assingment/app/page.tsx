import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col justify-center items-center h-80">
      <h1 className="font-bold text-2xl">
        Home Page
      </h1>
      <h4 className="my-4">
        interactive page: CSR
      </h4>
      <h4>
        static page: SSR 
      </h4>
    </main>
  );
}
