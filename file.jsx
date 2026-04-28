// App.jsx
import { useState } from "react";
export default function App() {
  const [user, setUser] = useState('');
  const [pw, setPw] = useState('');
  const [msg, setMsg] = useState('');

  const rules = [pw.length>=8, /[A-Z]/.test(pw), /[0-9]/.test(pw), /[!@#$]/.test(pw)];
  const labels = ['Min 8 chars','One uppercase','One number','One special char (!@#$)'];

  function login(){
    if(!user){ setMsg('Enter username'); return; }
    if(rules.includes(false)){ setMsg('Weak password!'); return; }
    setMsg(`Welcome, ${user}!`);
  }
  return (
    <div style={{maxWidth:300,margin:'40px auto',fontFamily:'sans-serif'}}>
      <h2>Login</h2>
      <input placeholder="Username" value={user} onChange={e=>setUser(e.target.value)} /><br/>
      <input type="password" placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)} /><br/>
      <ul>{labels.map((l,i)=><li key={i} style={{color:rules[i]?'green':'gray'}}>{l}</li>)}</ul>
      <button onClick={login}>Login</button>
      <p style={{color:msg.includes('Welcome')?'green':'red'}}>{msg}</p>
    </div>
  );
}
