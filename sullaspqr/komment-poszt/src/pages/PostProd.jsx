import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css'

export const PostProd = () => {
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);

        const formData = {
            id: e.target.id.value,
            name: e.target.name.value,
            price: e.target.price.value,
        };

        fetch('https://localhost:7242/api/Products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData),
        })
        .then(res => res.json())
        .then(data => {
            setMessage('Termék sikeresen hozzáadva!');
            setMessageType('success');
            e.target.reset();
            setLoading(false);
        })
        .catch(err => {
            setMessage(`Hiba: ${err.message}`);
            setMessageType('error');
            setLoading(false);
        });
    };

    return (
        <div className="p-5 content bg-whitesmoke">
            <h2 className="text-center mb-4">Új termék hozzáadása</h2>
            
            {message && (
                <div className={`alert alert-${messageType === 'success' ? 'success' : 'danger'} text-center mb-3`}>
                    {message}
                </div>
            )}

            <form onSubmit={handleSubmit} style={{ maxWidth: '600px', margin: '0 auto' }}>
                

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Név: </label>
                    <div className="col-sm-9">
                        <input 
                            type="text" 
                            className="form-control" 
                            placeholder="Pl.: Ceruzahalmaz" 
                            name="name"
                            required 
                        />
                    </div>
                </div>

                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Ár (Ft): </label>
                    <div className="col-sm-9">
                        <input 
                            type="number" 
                            className="form-control" 
                            placeholder="Pl.: 1500" 
                            name="price"
                            required 
                        />
                    </div>
                </div>

                <div className="text-center">
                    <button type="submit" className="btn btn-success" disabled={loading}>
                        {loading ? 'Hozzáadás...' : 'Termék hozzáadása'}
                    </button>
                    <button type="reset" className="btn btn-warning ms-3">
                        torles
                    </button>
                </div>
            </form>
        </div>
    );
};
