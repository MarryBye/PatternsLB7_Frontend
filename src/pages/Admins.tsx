import React from "react";
import AdminsAPI from "@/api/Admin";
import { type Admin } from "@/models/Admin";

const AdminsPage = () => {
    const [admins, setAdmins] = React.useState<Admin[]>([]);

    return (
        <div>
            <h1>Admins</h1>
            {
                admins.length === 0 ? <p>No admins found...</p> : (
                    <ul>
                        {
                            admins.map(admin => (
                                <li key={admin.id}>{admin.user_id}</li>
                            ))
                        }
                    </ul>
                )
            }
            <button onClick={async () => {
                const response = await AdminsAPI.getAdmins();
                await setAdmins(response.data);
            }}>
                Load Admins
            </button>
        </div>
    )
}

export default AdminsPage;