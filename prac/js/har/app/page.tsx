import axios from "axios";

async function getUserData() {
  await new Promise((resolve) => setTimeout(resolve, 3000))
  const response = await axios.get("http://localhost:3000/api/user");
  return response.data;
}

export default async function Home() {
  const  userDetails = await getUserData();

  return (
    <section className="flex flex-col justify-center h-screen">
      <div className="flex justify-center ">
        <div>
          {userDetails?.email}
        </div>
        <div>
          {userDetails?.name}
        </div>
      </div>
    </section>
  );
}
