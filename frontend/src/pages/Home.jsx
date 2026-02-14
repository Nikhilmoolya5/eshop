// import { useEffect, useState } from "react";
// import axios from "axios";
// import ProductCard from "../components/ProductCard";

// function Home() {
//   const [products, setProducts] = useState([]);
//   const [keyword, setKeyword] = useState("");

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const { data } = await axios.get("http://localhost:5000/api/products");
//       setProducts(data);
//     };

//     fetchProducts();
//   }, []);

//   const filteredProducts = products.filter(product =>
//     product.name.toLowerCase().includes(keyword.toLowerCase())
//   );

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-10">
//       <h1 className="text-3xl font-bold mb-4">Products</h1>

//       {/* 🔍 Search Box */}
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={keyword}
//         onChange={(e) => setKeyword(e.target.value)}
//         className="border px-4 py-2 mb-8 w-full max-w-md rounded"
//       />

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {filteredProducts.length > 0 ? (
//           filteredProducts.map(product => (
//             <ProductCard key={product._id} product={product} />
//           ))
//         ) : (
//           <p className="text-gray-500">No products found</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default Home;
import { useEffect, useState } from "react";
import axios from "axios";
import ProductCard from "../components/ProductCard";
import { useLocation } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  const location = useLocation();

  const keyword = new URLSearchParams(location.search).get("keyword") || "";

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await axios.get("http://localhost:5000/api/products");
      setProducts(data);
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(keyword.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Products</h1>

      {keyword && (
        <p className="mb-6 text-gray-600">
          Showing results for: <strong>{keyword}</strong>
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default Home;
// import { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";
// import ProductCard from "../components/ProductCard";

// function Home() {
//   const [products, setProducts] = useState([]);

//   const location = useLocation();
//   const keyword = new URLSearchParams(location.search).get("keyword") || "";

//   useEffect(() => {
//     const fetchProducts = async () => {
//       const { data } = await axios.get(
//         `http://localhost:5000/api/products?keyword=${keyword}`
//       );

//       setProducts(data.products || data);
//     };

//     fetchProducts();
//   }, [keyword]);

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-10">

//       <h1 className="text-3xl font-bold mb-8">
//         {keyword ? `Search Results: ${keyword}` : "Products"}
//       </h1>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {products.map(product => (
//           <ProductCard key={product._id} product={product} />
//         ))}
//       </div>

//     </div>
//   );
// }

// export default Home;

// import { useEffect, useState } from "react";
// import { useLocation } from "react-router-dom";
// import axios from "axios";
// import ProductCard from "../components/ProductCard";

// function Home() {
//   const [products, setProducts] = useState([]);

//   const location = useLocation();
//   // const keyword = new URLSearchParams(location.search).get("keyword") || "";
//   const keyword =
//   decodeURIComponent(
//     new URLSearchParams(location.search).get("keyword") || ""
//   );


//   useEffect(() => {
//     const fetchProducts = async () => {
//       const { data } = await axios.get(
//         `http://localhost:5000/api/products?keyword=${keyword}`
//       );

//       setProducts(data.products || data);
//     };

//     fetchProducts();
//   }, [keyword]);

//   return (
//     <div className="max-w-7xl mx-auto px-6 py-10">
//       <h1 className="text-3xl font-bold mb-8">
//         {keyword ? `Search Results: ${keyword}` : "Products"}
//       </h1>

//       {products.length === 0 && (
//         <p className="text-gray-500">No products found</p>
//       )}

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
//         {products.map((product) => (
//           <ProductCard key={product._id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// }

// export default Home;
