import axios from "axios";
import React, { useEffect, useState } from "react";

interface UserData {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  ph: string;
}

const Users = () => {
  const [users, setUsers] = useState<UserData[]>([]);
  const [btnState, setBtnState] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 3; 

  const fetchUsers = async () => {
    try {
      const res = await axios.get(
        `http://localhost:2000/api/users?page=${btnState}&limit=${limit}`
      );
      setUsers(res.data.users || []);

      const totalUsers = res.data.totalUsers || 0;
      setTotalPages(Math.ceil(totalUsers / limit));
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [btnState]);

  const pages: number[] = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div>
      <div id="tabDiv">
        <h1>Users</h1>
        <table style={{ width: "100%" }}>
          <thead>
            <tr>
              <th style={{ border: "1px solid black", padding: "8px" }}>ID</th>
              <th style={{ border: "1px solid black", padding: "8px" }}>
                First Name
              </th>
              <th style={{ border: "1px solid black", padding: "8px" }}>
                Last Name
              </th>
              <th style={{ border: "1px solid black", padding: "8px" }}>
                Email
              </th>
              <th style={{ border: "1px solid black", padding: "8px" }}>
                Phone
              </th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td style={{ border: "1px solid black", padding: "8px" }}>
                  {user.id}
                </td>
                <td style={{ border: "1px solid black", padding: "8px" }}>
                  {user.firstname}
                </td>
                <td style={{ border: "1px solid black", padding: "8px" }}>
                  {user.lastname}
                </td>
                <td style={{ border: "1px solid black", padding: "8px" }}>
                  {user.email}
                </td>
                <td style={{ border: "1px solid black", padding: "8px" }}>
                  {user.ph}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div id="btnDiv">
        {pages.map((num) => (
          <button key={num} onClick={() => setBtnState(num)}>
            {num}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Users;
