import React, { useState } from "react";
import axios from "axios";

export default function PasswordUpdate(){
  const [oldPassword, setOld] = useState("");
  const [newPassword, setNew] = useState("");

  const submit = async (e)=>{
    e.preventDefault();
    try{
      const token = localStorage.getItem('token');
      await axios.put('/api/user/password',
        { oldPassword, newPassword },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('Password updated');
      setOld(''); setNew('');
    }catch(err){
      alert(err.response?.data?.message || 'Failed');
    }
  };

  return (
    <form onSubmit={submit} style={{ padding:20 }}>
      <h2>Update Password</h2>
      <input placeholder="Old password" type="password" value={oldPassword} onChange={e=>setOld(e.target.value)} /><br/>
      <input placeholder="New password" type="password" value={newPassword} onChange={e=>setNew(e.target.value)} /><br/>
      <button type="submit">Update</button>
    </form>
  );
}