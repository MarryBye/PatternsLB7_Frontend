import React from "react";
import UsersAPI from "@/api/Users";
import { type User } from "@/models/User";

const UsersPage = () => {
    const [users, setUsers] = React.useState<User[]>([]);

    return (
        <div>
            <h1>Users</h1>
            {
                users.length === 0 ? <p>No users found...</p> : (
                    <ul>
                        {
                            users.map(user => (
                                <li key={user.id}>{user.name}</li>
                            ))
                        }
                    </ul>
                )
            }
            <button onClick={async () => {
                const response = await UsersAPI.getUsers();
                await setUsers(response.data);
            }}>
                Load Users
            </button>
        </div>
    )
}

export default UsersPage;