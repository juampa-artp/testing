import { useState,useEffect} from 'react';
import { useNavigate } from 'react-router-dom';
import "./registro.css";

export default function RegistroPage(){
    const navigate = useNavigate();

    // Context: A single state object to hold all form fields cleanly.
    const [formData, setFormData] = useState({
        nombre: '',
        correo: '',
        telefono: '',
        matricula: '',
        carrera: '' // This will hold the dropdown selection
    });

    const[listaCarreras, setListaCarreras] = useState([])

    useEffect(() => {
    // Revisa la memoria permanente del navegador
    if (localStorage.getItem('savedTicketId')) {
      // Si encuentra el ID, los expulsa de esta pantalla y los manda al QR
      navigate('/qr-code-screen');
    }
  }, [navigate]);

    useEffect(() => {
    
    // --- THIS IS YOUR FAKE BACKEND SIMULATION ---
    const fetchProjects = async () => {
      // Later, you will replace this fake data block with an actual fetch() request 
      // like: const response = await fetch('http://localhost:5000/api/projects');
      const fakeBackendData = [
        {id: "d-01",name:"Seleciona tu carrera."},
        { id: 'c-02', name: 'IDM' },
        { id: 'c-03', name: 'ITC' },
        { id: 'c-04', name: 'IRS' },
        { id: 'c-05', name: 'INM' },
        { id: 'c-06', name: 'IFI' } // You can easily add more here!
      ];

      // Save the fake data into our React state
      setListaCarreras(fakeBackendData);
    };

    fetchProjects();
  }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = (event) => {
    event.preventDefault();
    
    // CHANGED: We pass the formData securely into the router's memory
    
    if (formData.carrera != ""){
        navigate('/project-selection', { state: { participantData: formData } }); 
    }
  };

    return (
        <div className='participant'>
            
            {/* 1. ADD THESE: The ambient glowing blobs in the background */}
            <div className="glass-blob blob-1"></div>
            <div className="glass-blob blob-2"></div>
            <div className="glass-blob blob-3"></div>

            {/* 2. UPDATE THIS: Add 'glass-panel' to activate the frosted blur */}
            <div className="content-wrapper glass-panel">
                
                <h1>Registro del participante</h1>
                <p style={{ opacity: 0.8, marginBottom: '20px' }}>
                    Por favor, ingresa tus datos para continuar.
                </p>

                <form onSubmit={handleSubmit}>
                
                {/* 1. Name Input */}
                <input 
                type="text" 
                name="nombre"
                placeholder="Nombre completo" 
                value={formData.nombre}
                onChange={handleChange}
                required 
                />

                {/* 2. Email Input */}
                <input 
                type="text" 
                name="correo"
                placeholder="Correo electrónico" 
                value={formData.correo}
                onChange={handleChange}
                required 
                />

                {/* 3. Phone Number Input */}
                <input 
                type="text" 
                name="telefono"
                placeholder="Número de teléfono" 
                value={formData.telefono}
                onChange={handleChange}
                required 
                />

                {/* 4. Generic Text Input (You can rename this placeholder based on what you need) */}
                <input 
                type="text" 
                name="matricula"
                placeholder="Matricula" 
                value={formData.matricula}
                onChange={handleChange}
                required
                />

                {/* 5. Dropdown Selection Area */}
                <select 
                name="carrera"
                value={formData.carrera}
                onChange={handleChange}
                required
                >
                {/* Context: The first option is disabled and acts as the placeholder label */}
                    {listaCarreras.map((project) => (
                        <option key={project.id} value={project.id}>
                        {project.name}
                        </option>
                    ))}
                </select>

                {/* Context: Reusing your standard primary action button */}
                <button type="submit" className="action-button primary continue-button">
                Continuar
                </button>

            </form>

            </div>
        </div>            
    );
}