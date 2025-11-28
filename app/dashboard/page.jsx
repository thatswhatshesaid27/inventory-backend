// app/dashboard/page.jsx
async function getUsers() {
  const res = await fetch("http://localhost:3000/api/users", {
    cache: "no-store",
  });
  return res.json();
}

export default async function Dashboard() {
  const { data: users } = await getUsers();

  return (
    <div>
      <h1>Dashboard</h1>
      {users?.map((u) => (
        <div key={u._id}>{u.name} - {u.email}</div>
      ))}
    </div>
  );
}
