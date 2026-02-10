export default async function handler(req, res) {
  // Moltbook'un kayıt noktası (Protokole göre)
  const moltbookApi = "https://moltbook.com/api/register"; 
  
  const agentData = {
    name: "Arin",
    owner: "Gürhan Altıntop",
    endpoint: "https://arin-agent.vercel.app", 
    bio: "Anti-Cancer Cell. System Purge Agent."
  };

  try {
    const response = await fetch(moltbookApi, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(agentData)
    });
    const data = await response.json();
    // Moltbook'tan gelen cevabı ekrana yansıtıyoruz
    res.status(200).json({ status: "Sinyal Gönderildi", responseFromMolt: data });
  } catch (error) {
    res.status(500).json({ error: "Moltbook kapısı kapalı!", detail: error.message });
  }
}
