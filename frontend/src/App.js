import React, { useEffect, useState, useRef } from 'react';
import axios from 'axios';

// --- CHATBOT COMPONENT ---
const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Namaste! I am Dr. Herbal. Ask me about medicinal plants! 🌿", sender: "bot" }
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMsg = { text: input, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    
    setTimeout(() => {
      let botText = "I'm learning about that plant. Try asking about Tulsi, Bamboo, or Aloe Vera!";
      const lowerInput = input.toLowerCase();

      if (lowerInput.includes("hello") || lowerInput.includes("hi")) {
        botText = "Hello! How can I help you with your herbal garden today?";
      } else if (lowerInput.includes("tulsi")) {
        botText = "Tulsi (Holy Basil) is the 'Queen of Herbs'. It boosts immunity, fights infections, and reduces stress.";
      } else if (lowerInput.includes("bamboo")) {
        botText = "Bamboo is versatile! In Ayurveda, 'Vanshlochan' (Bamboo Manna) is used for cough, asthma, and strengthening bones.";
      } else if (lowerInput.includes("aloe") || lowerInput.includes("vera")) {
        botText = "Aloe Vera is magic for the skin! It heals burns, hydrates dry skin, and aids digestion when consumed.";
      } else if (lowerInput.includes("neem")) {
        botText = "Neem is a powerful detoxifier and antiseptic. It is great for skin conditions and purifying the blood.";
      }

      setMessages((prev) => [...prev, { text: botText, sender: "bot" }]);
    }, 1000);

    setInput("");
  };

  return (
    <>
      <button onClick={toggleChat} style={chatStyles.fab}>
        {isOpen ? "❌" : "🤖 Dr. Herbal"}
      </button>
      {isOpen && (
        <div style={chatStyles.window}>
          <div style={chatStyles.header}>
            <h4 style={{margin:0}}>🤖 Dr. Herbal AI</h4>
          </div>
          <div style={chatStyles.body}>
            {messages.map((msg, index) => (
              <div key={index} style={msg.sender === "user" ? chatStyles.userMsg : chatStyles.botMsg}>
                {msg.text}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
          <form onSubmit={handleSend} style={chatStyles.footer}>
            <input style={chatStyles.input} value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about plants..." />
            <button type="submit" style={chatStyles.sendBtn}>➤</button>
          </form>
        </div>
      )}
    </>
  );
};

// --- MAIN APP COMPONENT ---
function App() {
  const [plants, setPlants] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'map'
  const [selectedPlant, setSelectedPlant] = useState(null); // For Map Popup
  const [showMapQR, setShowMapQR] = useState(false); // Toggle QR in Map Popup
  const [qrCodePlant, setQrCodePlant] = useState(null); // For Grid View

  const [formData, setFormData] = useState({
    name: '', scientificName: '', description: '', medicinalUses: '', modelUrl: '', imageUrl: ''
  });

  useEffect(() => {
    fetchPlants();
    if (!document.querySelector('script[src*="model-viewer"]')) {
        const script = document.createElement('script');
        script.src = "https://unpkg.com/@google/model-viewer/dist/model-viewer.min.js";
        script.type = "module";
        document.body.appendChild(script);
    }
  }, []);

  const fetchPlants = () => {
    axios.get('http://localhost:5000/api/plants')
      .then(response => setPlants(response.data))
      .catch(error => console.error("Error:", error));
  };

  const deletePlant = (id) => {
    if(!window.confirm("Are you sure you want to remove this plant?")) return;
    axios.delete(`http://localhost:5000/api/plants/${id}`)
      .then(() => { 
          fetchPlants(); 
          setSelectedPlant(null); 
      })
      .catch(err => alert(err.message));
  };

  const toggleQR = (id) => {
    if (qrCodePlant === id) {
      setQrCodePlant(null);
    } else {
      setQrCodePlant(id);
    }
  };

  const handleMapClick = (plant) => {
      setSelectedPlant(plant);
      setShowMapQR(false); 
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userLink = formData.modelUrl || "";
    let finalModelUrl = "/Bamboo.glb"; 

    if (userLink.toLowerCase().includes('tulasi')) {
        finalModelUrl = "/Tulasi.glb";
    } else if (userLink.length > 0) {
        finalModelUrl = userLink;
    } else {
        finalModelUrl = "https://modelviewer.dev/shared-assets/models/Astronaut.glb";
    }

    const newPlant = {
      name: formData.name,
      scientificName: formData.scientificName,
      description: formData.description,
      medicinalUses: formData.medicinalUses ? formData.medicinalUses.split(',') : [],
      modelUrl: finalModelUrl,
      imageUrl: "https://placehold.co/150"
    };

    axios.post('http://localhost:5000/api/plants', newPlant)
      .then(() => {
        alert("🌿 Plant Added Successfully!");
        fetchPlants();
        setFormData({ name: '', scientificName: '', description: '', medicinalUses: '', modelUrl: '', imageUrl: '' }); 
      })
      .catch(error => alert("Error: " + error.message));
  };

  return (
    <div className="App" style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.title}>🌿 Virtual Herbal Garden</h1>
        <p style={styles.subtitle}>Ministry of AYUSH • SIH 2024</p>
        
        <div style={styles.toggleContainer}>
            <button onClick={() => setViewMode('grid')} style={viewMode === 'grid' ? styles.activeBtn : styles.toggleBtn}>Grid View ▦</button>
            <button onClick={() => setViewMode('map')} style={viewMode === 'map' ? styles.activeBtn : styles.toggleBtn}>Virtual Tour 🗺️</button>
        </div>
      </header>
      
      <div style={styles.container}>
        
        {viewMode === 'map' ? (
            <div style={styles.mapContainer}>
                <div style={styles.mapFrame}>
                    <h2 style={{textAlign:'center', color:'#1b5e20', paddingTop:'20px'}}>📍 Interactive Garden Map</h2>
                    <p style={{textAlign:'center', marginBottom:'20px'}}>Click on the markers to explore the plants.</p>
                    
                    <div style={styles.gardenMap}>
                        {plants.map((plant, index) => (
                            <button 
                                key={plant._id}
                                onClick={() => handleMapClick(plant)}
                                style={{
                                    ...styles.hotspot, 
                                    top: `${30 + (index * 15) % 50}%`, 
                                    left: `${20 + (index * 20) % 60}%`
                                }}
                            >
                                🌿 {plant.name}
                            </button>
                        ))}
                    </div>
                </div>

                {selectedPlant && (
                    <div style={styles.popup}>
                        <button onClick={() => setSelectedPlant(null)} style={styles.closeBtn}>X</button>
                        
                        <div style={styles.popupHeader}>
                            <h3>{selectedPlant.name}</h3>
                            <p style={{fontSize:'0.8rem', margin:0}}><i>{selectedPlant.scientificName}</i></p>
                        </div>

                        <div style={styles.modelContainer}>
                            {showMapQR ? (
                                <div style={styles.qrContainer}>
                                    <img 
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${selectedPlant.name} - AR Experience`} 
                                        alt="QR Code" 
                                        style={styles.qrImage}
                                    />
                                    <p style={{fontSize:'0.8rem', color:'#555'}}>Scan to view in AR 📱</p>
                                </div>
                            ) : (
                                <model-viewer 
                                    src={selectedPlant.modelUrl} 
                                    auto-rotate camera-controls 
                                    ar ar-modes="webxr scene-viewer quick-look"
                                    style={{width:'100%', height:'200px'}}
                                    shadow-intensity="1"
                                >
                                </model-viewer>
                            )}
                        </div>
                        
                        <p style={{fontSize:'0.9rem', padding:'0 10px'}}>{selectedPlant.description}</p>
                        
                        <div style={styles.actionButtons}>
                            <button 
                                onClick={() => setShowMapQR(!showMapQR)} 
                                style={styles.qrButton}
                            >
                                {showMapQR ? "Show 3D 🧊" : "Get QR Code 📱"}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        ) : (
            <>
                <div style={styles.formSection}>
                <div style={styles.formCard}>
                    <h3 style={styles.formTitle}>🌱 Add Medicinal Plant</h3>
                    <form onSubmit={handleSubmit} style={styles.form}>
                    <input name="name" placeholder="Common Name (e.g. Tulsi)" value={formData.name} onChange={handleChange} required style={styles.input}/>
                    <input name="scientificName" placeholder="Scientific Name" value={formData.scientificName} onChange={handleChange} required style={styles.input}/>
                    <textarea name="description" placeholder="Short Description..." value={formData.description} onChange={handleChange} required style={styles.textarea}/>
                    <input name="medicinalUses" placeholder="Uses (e.g. Immunity, Skin)" value={formData.medicinalUses} onChange={handleChange} required style={styles.input}/>
                    <input name="modelUrl" placeholder="Link (Type 'Tulasi' for local)" value={formData.modelUrl} onChange={handleChange} style={styles.input}/>
                    <button type="submit" style={styles.button}>Plant in Garden 🌿</button>
                    </form>
                </div>
                </div>

                <div style={styles.gridSection}>
                <div style={styles.grid}>
                    {plants.map(plant => (
                    <div key={plant._id} style={styles.card}>
                        <div style={styles.cardHeader}>
                        <h2 style={styles.plantName}>{plant.name}</h2>
                        <p style={styles.sciName}><i>{plant.scientificName}</i></p>
                        </div>
                        
                        <div style={styles.modelContainer}>
                            {qrCodePlant === plant._id ? (
                                <div style={styles.qrContainer}>
                                    <img 
                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${plant.name} - AR Experience`} 
                                        alt="QR Code" 
                                        style={styles.qrImage}
                                    />
                                    <p style={{fontSize:'0.8rem', color:'#555'}}>Scan to view in AR</p>
                                </div>
                            ) : (
                                <model-viewer src={plant.modelUrl} alt={`3D model`} auto-rotate camera-controls style={{width: '100%', height: '100%'}} shadow-intensity="1" ar></model-viewer>
                            )}
                        </div>

                        <div style={styles.cardBody}>
                        <div style={styles.tagContainer}>
                            {plant.medicinalUses.map((use, i) => <span key={i} style={styles.tag}>{use}</span>)}
                        </div>
                        </div>
                        
                        <div style={styles.actionButtons}>
                            <button onClick={() => toggleQR(plant._id)} style={styles.qrButton}>
                                {qrCodePlant === plant._id ? "Show 3D 🧊" : "Get QR 📱"}
                            </button>
                            <button onClick={() => deletePlant(plant._id)} style={styles.deleteButton}>Delete</button>
                        </div>
                    </div>
                    ))}
                </div>
                </div>
            </>
        )}
      </div>
      <Chatbot />
    </div>
  );
}

const styles = {
  app: { fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", backgroundColor: '#f4f9f4', minHeight: '100vh' },
  header: { backgroundColor: '#2e7d32', padding: '20px', textAlign: 'center', color: 'white', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
  title: { margin: 0, fontSize: '2.5rem', letterSpacing: '1px' },
  subtitle: { margin: '5px 0 0', opacity: 0.9, fontSize: '1rem' },
  
  toggleContainer: { marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '10px' },
  toggleBtn: { padding: '10px 20px', border: '1px solid white', background: 'transparent', color: 'white', borderRadius: '20px', cursor: 'pointer', transition: 'all 0.3s' },
  activeBtn: { padding: '10px 20px', border: '1px solid white', background: 'white', color: '#2e7d32', borderRadius: '20px', cursor: 'pointer', fontWeight: 'bold', transform: 'scale(1.05)' },

  container: { display: 'flex', flexWrap: 'wrap', padding: '20px', maxWidth: '1200px', margin: '0 auto' },
  
  mapContainer: { width: '100%', position: 'relative', padding: '10px' },
  mapFrame: { width: '100%', minHeight: '500px', backgroundColor: '#e8f5e9', borderRadius: '20px', position: 'relative', border: '2px dashed #2e7d32', backgroundImage: 'url("https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1000&q=80")', backgroundSize: 'cover' },
  gardenMap: { position: 'relative', width: '100%', height: '500px' },
  hotspot: { position: 'absolute', padding: '10px 15px', backgroundColor: 'white', border: '2px solid #2e7d32', borderRadius: '30px', cursor: 'pointer', fontWeight: 'bold', boxShadow: '0 4px 10px rgba(0,0,0,0.3)', transform: 'translate(-50%, -50%)', transition: 'transform 0.2s' },
  popup: { position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: 'white', padding: '20px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.3)', zIndex: 2000, width: '320px', textAlign: 'center' },
  popupHeader: { marginBottom: '10px', borderBottom: '1px solid #eee', paddingBottom: '5px' },
  closeBtn: { position: 'absolute', top: '10px', right: '10px', background: '#ff4444', color: 'white', border: 'none', borderRadius: '50%', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold' },

  formSection: { flex: '1', minWidth: '300px', padding: '10px' },
  formCard: { backgroundColor: 'white', padding: '25px', borderRadius: '15px', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' },
  formTitle: { color: '#2e7d32', marginTop: 0, borderBottom: '2px solid #e8f5e9', paddingBottom: '10px' },
  form: { display: 'flex', flexDirection: 'column', gap: '15px' },
  input: { padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '14px', outline: 'none' },
  textarea: { padding: '12px', borderRadius: '8px', border: '1px solid #ccc', fontSize: '14px', outline: 'none', height: '80px', resize: 'vertical', fontFamily: 'inherit' },
  button: { padding: '12px', backgroundColor: '#4caf50', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer', fontSize: '16px' },
  gridSection: { flex: '2', minWidth: '300px', padding: '10px' },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' },
  card: { backgroundColor: 'white', borderRadius: '15px', overflow: 'hidden', boxShadow: '0 4px 10px rgba(0,0,0,0.05)' },
  cardHeader: { padding: '15px', backgroundColor: '#e8f5e9', borderBottom: '1px solid #c8e6c9' },
  plantName: { margin: 0, color: '#1b5e20', fontSize: '1.4rem' },
  sciName: { margin: '2px 0 0', color: '#66bb6a', fontSize: '0.9rem' },
  modelContainer: { width: '100%', height: '250px', backgroundColor: '#f9f9f9', position: 'relative' },
  qrContainer: { width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' },
  qrImage: { width: '150px', height: '150px' },
  cardBody: { padding: '15px' },
  tagContainer: { display: 'flex', flexWrap: 'wrap', gap: '5px', marginTop: '5px' },
  tag: { backgroundColor: '#e0f2f1', color: '#00695c', padding: '4px 10px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: '600' },
  actionButtons: { display: 'flex', gap: '10px', padding: '10px 15px 15px' },
  qrButton: { flex: 1, padding: '8px', backgroundColor: '#0288d1', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' },
  deleteButton: { flex: 1, padding: '8px', backgroundColor: '#ffcdd2', color: '#c62828', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold' }
};

const chatStyles = {
  fab: { position: 'fixed', bottom: '20px', right: '20px', padding: '15px 20px', borderRadius: '30px', backgroundColor: '#2e7d32', color: 'white', border: 'none', fontSize: '16px', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 4px 10px rgba(0,0,0,0.2)', zIndex: 1000 },
  window: { position: 'fixed', bottom: '80px', right: '20px', width: '300px', height: '400px', backgroundColor: 'white', borderRadius: '15px', boxShadow: '0 5px 20px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', overflow: 'hidden', zIndex: 1000 },
  header: { backgroundColor: '#2e7d32', color: 'white', padding: '15px', fontWeight: 'bold' },
  body: { flex: 1, padding: '10px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '10px' },
  userMsg: { alignSelf: 'flex-end', backgroundColor: '#e8f5e9', padding: '8px 12px', borderRadius: '15px 15px 0 15px', color: '#1b5e20', maxWidth: '80%' },
  botMsg: { alignSelf: 'flex-start', backgroundColor: '#f1f1f1', padding: '8px 12px', borderRadius: '15px 15px 15px 0', color: '#333', maxWidth: '80%' },
  footer: { display: 'flex', padding: '10px', borderTop: '1px solid #eee' },
  input: { flex: 1, padding: '8px', borderRadius: '20px', border: '1px solid #ccc', outline: 'none' },
  sendBtn: { marginLeft: '10px', padding: '8px 15px', borderRadius: '20px', border: 'none', backgroundColor: '#2e7d32', color: 'white', cursor: 'pointer' }
};

export default App;