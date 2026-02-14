// import { Link } from "react-router-dom";

// function ProductCard({ product }) {
//   return (
//     <div className="bg-white p-4 rounded-xl shadow">
//       <img
//         src={product.image}
//         alt={product.name}
//         className="w-full h-48 object-contain"
//       />

//       <h2 className="font-bold mt-2">{product.name}</h2>
//       <p className="text-gray-700">₹{product.price}</p>

//       <Link
//         to={`/product/${product._id}`}
//         className="inline-block mt-3 bg-black text-white px-4 py-2 rounded"
//       >
//         View
//       </Link>
//     </div>
//   );
// }

// export default ProductCard;
// import { Link } from "react-router-dom";

// function ProductCard({ product }) {
//   return (
//     <div className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition duration-300 overflow-hidden group">

//       {/* IMAGE */}
//       <div className="h-52 bg-gray-50 flex items-center justify-center overflow-hidden">
//         <img
//           src={product.image}
//           alt={product.name}
//           className="h-full object-contain group-hover:scale-105 transition duration-300"
//         />
//       </div>

//       {/* CONTENT */}
//       <div className="p-4">
//         <h2 className="font-semibold text-lg mb-1 line-clamp-1">
//           {product.name}
//         </h2>

//         <p className="text-xl font-bold text-black mb-3">
//           ₹{product.price}
//         </p>

//         <Link
//           to={`/product/${product._id}`}
//           className="block text-center bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-800 transition"
//         >
//           View Product
//         </Link>
//       </div>
//     </div>
//   );
// }

// export default ProductCard;
import { Link } from "react-router-dom";

function ProductCard({ product }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-1">

      <div className="overflow-hidden rounded-xl">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-contain transition duration-300 hover:scale-105"
        />
      </div>

      <h2 className="font-semibold mt-4 text-lg">
        {product.name}
      </h2>

      <p className="text-gray-700 font-medium text-lg">
        ₹{product.price}
      </p>

      <Link
        to={`/product/${product._id}`}
        className="block mt-4 bg-black text-white text-center py-2 rounded-lg hover:bg-gray-900 transition"
      >
        View Product
      </Link>

    </div>
  );
}

export default ProductCard;
