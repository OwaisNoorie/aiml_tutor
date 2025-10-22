"use client";
import { useState } from "react";

export default function Home() {
  const [messages, setMessages] = useState<{role:"user"|"assistant", content:string}[]>([
    { role:"assistant", content:"Hi! I’m your AIML tutor. Ask about ML basics or say 'quiz me'."}
  ]);
  const [input, setInput] = useState("What is overfitting?");

  async function send() {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message: input })
    });
    const data = await res.json();
    setMessages(m => [...m, {role:"user", content: input}, {role:"assistant", content: data.reply}]);
    setInput("");
  }

  return (
    <main style={{maxWidth:900, margin:"24px auto", padding:"0 12px"}}>
      <h1>🧠 AIML Tutor</h1>
      <div style={{border:"1px solid #ddd", borderRadius:12, padding:12, minHeight:320}}>
        {messages.map((m, i) => (
          <div key={i} style={{whiteSpace:"pre-wrap", margin:"8px 0"}}>
            <b>{m.role === "user" ? "You" : "Tutor"}:</b> {m.content}
          </div>
        ))}
      </div>
      <div style={{display:"flex", gap:8, marginTop:12}}>
        <input value={input} onChange={e=>setInput(e.target.value)} style={{flex:1, padding:10, borderRadius:8, border:"1px solid #ccc"}} />
        <button onClick={send} style={{padding:"10px 16px", borderRadius:8, border:"1px solid #ccc", cursor:"pointer"}}>Send</button>
      </div>
      <p style={{fontSize:12, color:"#666", marginTop:8}}>This starter returns answers using a naive RAG stub. Plug your LLM in <code>app/api/chat/route.ts</code>.</p>
    </main>
  );
}
