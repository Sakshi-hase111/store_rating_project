import React, { useEffect, useState } from "react";
import axios from "axios";

export default function AdminDashboard() {
  const [stats, setStats] = useState({ users: 0, stores: 0, ratings: 0 });
  const [users, setUsers] = useState([]);
  const [stores, setStores] = useState([]);
  const [qUser, setQUser] = useState("");
  const [qStore, setQStore] = useState("");

  const token = localStorage.getItem("token");
  const auth = { headers: { Authorization: `Bearer ${token}` } };

  useEffect(() => { fetchStats(); fetchUsers(); fetchStores(); }, []);

  const fetchStats = async () => {
    const { data } = await axios.get("/api/admin/stats", auth);
    setStats(data);
  };
  const fetchUsers = async (q="") => {
    const { data } = await axios.get(`/api/admin/users${q?`?q=${encodeURIComponent(q)}`:''}`, auth);
    setUsers(data);
  };
  const fetchStores = async (q="") => {
    const { data } = await axios.get(`/api/admin/stores${q?`?q=${encodeURIComponent(q)}`:''}`, auth);
    setStores(data);
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Admin Dashboard</h2>

      <div style={{ display: "flex", gap: 16 }}>
        <Box label="Users" value={stats.users} />
        <Box label="Stores" value={stats.stores} />
        <Box label="Ratings" value={stats.ratings} />
      </div>

      <hr />

      <h3>Users</h3>
      <input placeholder="Search user name/email" value={qUser}
             onChange={(e)=> setQUser(e.target.value)}
             onKeyDown={(e)=> e.key==='Enter' && fetchUsers(qUser)} />
      <button onClick={()=>fetchUsers(qUser)}>Search</button>
      <table border="1" cellPadding="6" style={{ marginTop: 10, width:"100%" }}>
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Role</th><th>Address</th></tr></thead>
        <tbody>{users.map(u=>(
          <tr key={u.id}><td>{u.id}</td><td>{u.name}</td><td>{u.email}</td><td>{u.role}</td><td>{u.address}</td></tr>
        ))}</tbody>
      </table>

      <h3 style={{ marginTop: 24 }}>Stores</h3>
      <input placeholder="Search store name/address" value={qStore}
             onChange={(e)=> setQStore(e.target.value)}
             onKeyDown={(e)=> e.key==='Enter' && fetchStores(qStore)} />
      <button onClick={()=>fetchStores(qStore)}>Search</button>
      <table border="1" cellPadding="6" style={{ marginTop: 10, width:"100%" }}>
        <thead><tr><th>ID</th><th>Name</th><th>Email</th><th>Address</th><th>Overall</th></tr></thead>
        <tbody>{stores.map(s=>(
          <tr key={s.id}><td>{s.id}</td><td>{s.name}</td><td>{s.email}</td><td>{s.address}</td><td>{s.overallrating}</td></tr>
        ))}</tbody>
      </table>
    </div>
  );
}
function Box({label, value}) {
  return (
    <div style={{ border:'1px solid #ddd', borderRadius:8, padding:12, minWidth:120, textAlign:'center' }}>
      <div style={{ fontSize:12, color:'#666' }}>{label}</div>
      <div style={{ fontSize:24, fontWeight:600 }}>{value}</div>
    </div>
  );
}