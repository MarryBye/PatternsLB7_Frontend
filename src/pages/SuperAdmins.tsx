import React from "react";
import SuperAdminAPI from "@/api/SuperAdmin";
import { type SuperAdmin } from "@/models/SuperAdmin";

const SuperAdminsPage = () => {
    const [superAdmins, setSuperAdmins] = React.useState<SuperAdmin[]>([]);

    return (
        <div>
            <h1>Super Admins</h1>
            {
                superAdmins.length === 0 ? <p>No super admins found...</p> : (
                    <ul>
                        {
                            superAdmins.map(superAdmin => (
                                <li key={superAdmin.id}>{superAdmin.user_id}</li>
                            ))
                        }
                    </ul>
                )
            }
            <button onClick={async () => {
                const response = await SuperAdminAPI.getSuperAdmins();
                await setSuperAdmins(response.data);
            }}>
                Load Super Admins
            </button>
        </div>
    )
}

export default SuperAdminsPage;