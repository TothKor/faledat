import { useEffect, useState } from 'react';
import '../App.css'

export const GetProdById = ({ productId = 'x01' }) => {
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchId, setSearchId] = useState(productId);
    const [tempId, setTempId] = useState(productId);

    const fetchProduct = (id) => {
        setLoading(true);
        fetch(`https://localhost:7242/api/Products/${id}`)
            .then(res => res.json())
            .then(data => {
                const productData = data.product || data || null;
                setProduct(productData);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    };

    useEffect(() => {
        fetchProduct(searchId);
    }, [searchId]);

    const handleSearch = (e) => {
        e.preventDefault();
        setSearchId(tempId);
    };

    if (loading) return <div className="p-5 content bg-whitesmoke text-center"><h3>Betöltés...</h3></div>;

    return (
        <div className="p-5 content bg-whitesmoke">
            <h2 className="text-center mb-4">Termék keresés ID alapján</h2>
            
            <form onSubmit={handleSearch} className="mb-4">
                <div className="form-group row pb-3">
                    <label className="col-sm-3 col-form-label">Termék ID: </label>
                    <div className="col-sm-9">
                        <input 
                            type="text" 
                            className="form-control" 
                            placeholder="Adja meg a termék ID-jét!" 
                            value={tempId}
                            onChange={(e) => setTempId(e.target.value)}
                        />
                    </div>
                </div>
                <div className="text-center">
                    <button type="submit" className="btn btn-primary">Keresés</button>
                </div>
            </form>

            {error && <div className="alert alert-danger text-center">{error}</div>}

            {product ? (
                <div className="card mx-auto" style={{ maxWidth: '500px' }}>
                    <div className="card-body">
                        <h5 className="card-title">{product.name || 'Név nélkül'}</h5>
                        <p className="card-text">
                            <strong>ID:</strong> {product.id || 'N/A'}<br/>
                            <strong>Ár:</strong> {product.price ? `${product.price} Ft` : 'N/A'}<br/>
                        </p>
                    </div>
                </div>
            ) : (
                <p className="text-center">Nincs ilyen termék</p>
            )}
        </div>
    );
};