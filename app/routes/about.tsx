







import { useEffect, useState } from "react";

export default function About() {
    const [users, setUsers] = useState([]);

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((res) => res.json())
            .then((data) => setUsers(data))
            .catch((err) => console.log(err));
    }, []);

    return (
        <div className="p-6">
            <h1 className="text-3xl mb-4">Users ({users.length})</h1>

            <div className="grid grid-cols-3 gap-4">
                {users.map((user, i) => (
                    <div key={i} className="border p-4 rounded shadow bg-green-400">
                        <h2 className="font-bold">Name: {user.name}</h2>
                        <p>Email: {user.email}</p>
                        <p>Title: {user.title}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
