import { useState } from 'react';
import AdvancedNavbar from './components/AdvancedNavbar';
import AdvancedButton from './components/AdvancedButton';
import './App.css';

function App() {
  const [loading, setLoading] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [selectedMob, setSelectedMob] = useState(null);
  const [selectedBiome, setSelectedBiome] = useState(null);

  const simulateApiCall = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert('Operación completada!');
    }, 2000);
  };

  // Datos de mobs de Minecraft
  const mobsData = [
    {
      id: 1,
      name: 'Creeper',
      description: 'Una criatura explosiva que se acerca sigilosamente a los jugadores',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwadUYeshOxAVOvQ9ZKklggrMeZ0pyTy1ivQ&s',
      health: 20,
      behavior: 'Hostil',
      drops: ['Pólvora']
    },
    {
      id: 2,
      name: 'Enderman',
      description: 'Una criatura alta y negra que teletransporta y odia que lo miren',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvTb2A3p3b2ZGzRoWCusBX5C9AfASkUP_M0Q&s',
      health: 40,
      behavior: 'Neutral',
      drops: ['Perla de ender']
    },
    {
      id: 3,
      name: 'Zombie',
      description: 'Un no muerto que aparece de noche y en lugares oscuros',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR0ibhlUQA9_FZwxRtCZpaocV6Fk1wGnRxIhQ&s',
      health: 20,
      behavior: 'Hostil',
      drops: ['Hierro', 'Zanahoria', 'Papa']
    },
    {
      id: 4,
      name: 'Esqueleto',
      description: 'Un esqueleto que dispara flechas desde la distancia',
      image: 'https://production-tailoy-repo-magento-statics.s3.amazonaws.com/imagenes/872x872/productos/i/f/i/figura-de-accion-minecraft-diamond-coleccionable-de-55-de-esqueleto-82249006-default-2.jpg',
      health: 20,
      behavior: 'Hostil',
      drops: ['Flechas', 'Huesos', 'Arco']
    }
  ];

  // Datos de biomas
  const biomesData = [
    {
      id: 1,
      name: 'Bosque',
      description: 'Lleno de árboles, flores y vida animal',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR3XhWsBv-KSxvtiF2LqbxdlwVqpgp-l-yUNQ&s',
      features: ['Robles', 'Abedules', 'Lobos', 'Flores']
    },
    {
      id: 2,
      name: 'Desierto',
      description: 'Un paisaje árido con cactus y templos ocultos',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB6toRjK7i4wm6ijSRgi2rzAENfv608Q8wYg&s',
      features: ['Cactus', 'Templos del desierto', 'Zombies del desierto']
    },
    {
      id: 3,
      name: 'Océano',
      description: 'Vastas extensiones de agua con vida marina',
      image: 'https://microsofters.com/wp-content/uploads/2018/07/513otlpnkox01.jpg',
      features: ['Delfines', 'Peces', 'Barcos hundidos', 'Monumentos oceánicos']
    },
    {
      id: 4,
      name: 'Montaña',
      description: 'Altas elevaciones con nieve y vistas espectaculares',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZKQErfayBNZvRPi3Xft5luofxifA7CmUtjw&s',
      features: ['Nieve', 'Cabras', 'Emeraldas', 'Vistas panorámicas']
    }
  ];

  const renderContent = () => {
    switch(activeSection) {
      case 'inicio':
        return (
          <div className="section-content">
            <div className="hero-section">
              <h1>Bienvenido a Minecraft Wiki</h1>
              <p>Tu guía completa para explorar el mundo de Minecraft</p>
              <div className="hero-image"></div>
            </div>
            
            <div className="stats-grid">
              <div className="stat-card">
                <h3>700+</h3>
                <p>Bloques diferentes</p>
              </div>
              <div className="stat-card">
                <h3>80+</h3>
                <p>Criaturas únicas</p>
              </div>
              <div className="stat-card">
                <h3>60+</h3>
                <p>Biomas para explorar</p>
              </div>
            </div>
          </div>
        );
      
      case 'figuras':
        return (
          <div className="section-content">
            <h2>🦸 Criaturas de Minecraft</h2>
            <p className="section-description">
              Descubre todas las criaturas que habitan en el mundo de Minecraft
            </p>
            
            <div className="mobs-grid">
              {mobsData.map(mob => (
                <div 
                  key={mob.id} 
                  className={`mob-card ${selectedMob?.id === mob.id ? 'mob-card--selected' : ''}`}
                  onClick={() => setSelectedMob(mob)}
                >
                  <div className="mob-image">
                    <img src={mob.image} alt={mob.name} />
                    <div className="mob-health">❤️ {mob.health}</div>
                  </div>
                  <div className="mob-info">
                    <h3>{mob.name}</h3>
                    <p>{mob.description}</p>
                    <div className="mob-tags">
                      <span className={`tag tag--${mob.behavior.toLowerCase()}`}>
                        {mob.behavior}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Panel de detalles del mob seleccionado */}
            {selectedMob && (
              <div className="detail-panel">
                <h3>Detalles de {selectedMob.name}</h3>
                <div className="detail-content">
                  <div className="detail-image">
                    <img src={selectedMob.image} alt={selectedMob.name} />
                  </div>
                  <div className="detail-info">
                    <div className="detail-item">
                      <strong>Salud:</strong> {selectedMob.health} puntos
                    </div>
                    <div className="detail-item">
                      <strong>Comportamiento:</strong> {selectedMob.behavior}
                    </div>
                    <div className="detail-item">
                      <strong>Botín:</strong> {selectedMob.drops.join(', ')}
                    </div>
                    <div className="detail-item">
                      <strong>Descripción:</strong> {selectedMob.description}
                    </div>
                  </div>
                </div>
                <button 
                  className="close-detail"
                  onClick={() => setSelectedMob(null)}
                >
                  Cerrar detalles
                </button>
              </div>
            )}
          </div>
        );
      
      case 'construcciones':
        return (
          <div className="section-content">
            <h2>🏗️ Construcciones Épicas</h2>
            <p className="section-description">
              Inspírate con estas increíbles construcciones de la comunidad
            </p>
            
            <div className="gallery-grid">
              <div className="gallery-item">
                <div className="construction-image castle"></div>
                <div className="construction-info">
                  <h3>Castillo Medieval</h3>
                  <p>Materiales: Piedra, Madera oscura, Vidrio</p>
                  <div className="difficulty">
                    <span className="difficulty-label">Dificultad:</span>
                    <span className="difficulty-value medium">Media</span>
                  </div>
                </div>
              </div>
              
              <div className="gallery-item">
                <div className="construction-image mansion"></div>
                <div className="construction-info">
                  <h3>Mansión Moderna</h3>
                  <p>Materiales: Concrete blanco, Vidrio, Acacia</p>
                  <div className="difficulty">
                    <span className="difficulty-label">Dificultad:</span>
                    <span className="difficulty-value high">Alta</span>
                  </div>
                </div>
              </div>
              
              <div className="gallery-item">
                <div className="construction-image farm"></div>
                <div className="construction-info">
                  <h3>Granja Automática</h3>
                  <p>Materiales: Redstone, Observers, Pistons</p>
                  <div className="difficulty">
                    <span className="difficulty-label">Dificultad:</span>
                    <span className="difficulty-value medium">Media</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'biomas':
        return (
          <div className="section-content">
            <h2>🌍 Biomas de Minecraft</h2>
            <p className="section-description">
              Explora los diversos ecosistemas que componen el mundo de Minecraft
            </p>
            
            <div className="biomes-grid">
              {biomesData.map(biome => (
                <div 
                  key={biome.id}
                  className="biome-card"
                  onMouseEnter={() => setSelectedBiome(biome.id)}
                  onMouseLeave={() => setSelectedBiome(null)}
                >
                  <div className="biome-image">
                    <img src={biome.image} alt={biome.name} />
                    <div className={`biome-overlay ${selectedBiome === biome.id ? 'active' : ''}`}>
                      <h3>{biome.name}</h3>
                    </div>
                  </div>
                  <div className="biome-info">
                    <h3>{biome.name}</h3>
                    <p>{biome.description}</p>
                    <div className="biome-features">
                      <strong>Características:</strong>
                      <ul>
                        {biome.features.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'tutoriales':
        return (
          <div className="section-content">
            <h2>🎓 Tutoriales y Guías</h2>
            <p className="section-description">
              Aprende técnicas avanzadas y mejora tus habilidades en Minecraft
            </p>
            
            <div className="tutorials-grid">
              <div className="tutorial-card">
                <div className="tutorial-icon">⛏️</div>
                <h3>Cómo Encontrar Diamantes</h3>
                <ul>
                  <li>Niveles Y: -58 a -64</li>
                  <li>Usa picos de hierro o mejor</li>
                  <li>Mina en patrones de ramificación</li>
                </ul>
                <AdvancedButton variant="primary" size="small">
                  Ver tutorial completo
                </AdvancedButton>
              </div>
              
              <div className="tutorial-card">
                <div className="tutorial-icon">🏠</div>
                <h3>Base para Sobrevivir la Primera Noche</h3>
                <ul>
                  <li>Recoge madera rápidamente</li>
                  <li>Crea una mesa de crafteo</li>
                  <li>Fabrica herramientas básicas</li>
                </ul>
                <AdvancedButton variant="primary" size="small">
                  Ver tutorial completo
                </AdvancedButton>
              </div>
              
              <div className="tutorial-card">
                <div className="tutorial-icon">⚡</div>
                <h3>Sistema de Redstone Básico</h3>
                <ul>
                  <li>Puertas automáticas</li>
                  <li>Sistemas de iluminación</li>
                  <li>Trampas simples</li>
                </ul>
                <AdvancedButton variant="primary" size="small">
                  Ver tutorial completo
                </AdvancedButton>
              </div>
            </div>
          </div>
        );
      
      default:
        return (
          <div className="section-content">
            <h1>Bienvenido a Minecraft Wiki</h1>
            <p>Selecciona una sección del menú para comenzar.</p>
          </div>
        );
    }
  };

  return (
    <>
      <AdvancedNavbar activeSection={activeSection} onSectionChange={setActiveSection} />
      
      <div className="main-container">
        {renderContent()}
        
        {/* Mostrar botones solo en la sección de inicio */}
        {activeSection === 'inicio' && (
          <div className="App">
            <h2>Componentes Interactivos</h2>
            
            <div className="button-container">
              <AdvancedButton variant="primary" size="medium">
                Explorar Mobs
              </AdvancedButton>
              
              <AdvancedButton variant="secondary" size="medium">
                Ver Biomas
              </AdvancedButton>
              
              <AdvancedButton variant="danger" size="medium">
                Tutoriales
              </AdvancedButton>
              
              <AdvancedButton 
                variant="primary" 
                loading={loading}
                onClick={simulateApiCall}
              >
                Cargar Datos
              </AdvancedButton>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default App;