import { useEffect, useState } from 'react';
import '../App.css'

export const GetProd = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch('https://localhost:7242/api/Products')
            .then(res => res.json())
            .then(data => {
                const productsArray = Array.isArray(data) ? data : data.data || [];
                setProducts(productsArray);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <div className="p-5 content bg-whitesmoke text-center"><h3>Betöltés...</h3></div>;
    if (error) return <div className="p-5 content bg-whitesmoke text-center text-danger"><h3>Hiba: {error}</h3></div>;

    return (
        <div className="p-5 content bg-whitesmoke">
            <h2 className="text-center mb-4">Összes termék</h2>
            {products.length === 0 ? (
                <p className="text-center">Nincs elérhető termék</p>
            ) : (
                <div className="row">
                    {products.map((product, idx) => (
                        <div key={idx} className="col-md-4 mb-4">
                            <div className="card">
                                <div className="card-body">
                                    <h5 className="card-title">{product.name || 'Név nélkül'}</h5>
                                    <p className="card-text">
                                        <strong>ID:</strong> {product.id || 'N/A'}<br/>
                                        <strong>Ár:</strong> {product.price ? `${product.price} Ft` : 'N/A'}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};