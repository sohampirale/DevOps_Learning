import {prisma} from "db/client"

export default async function Home() {
  await prisma.user.create({
    data:{
      username:Math.random().toString(),
      password:Math.random().toString()
    }
  })
  const users = await prisma.user.findMany();

  return (
    <div>
      <p>Users</p>
      {JSON.stringify(users)}
    </div>
  );
}
