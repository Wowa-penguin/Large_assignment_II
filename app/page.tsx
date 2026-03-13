import { cookies } from "next/headers";

export default async function Home() {
  const cookieStore = await cookies();
  const theme = cookieStore.getAll();

  console.log(theme);

  return (
    <div>
      <h1>Home</h1>
    </div>
  );
}
