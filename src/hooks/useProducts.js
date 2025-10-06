import axios from "axios";
import { useEffect, useState } from "react";

const useProducts = () => {
  const [products, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios("../furnitureData.json")
      .then((data) => setProduct(data.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);
  return { products, loading, error };
};
export default useProducts;
