// import { Link, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// function Navbar() {
//   const navigate = useNavigate();

//   const { userInfo, logout } = useContext(AuthContext);
//   const { cartItems } = useContext(CartContext);

//   const logoutHandler = () => {
//     logout();
//     navigate("/login");
//   };

//   const cartCount = cartItems.reduce((a, c) => a + c.qty, 0);

//   return (
//     <nav className="sticky top-0 z-50 bg-black text-white shadow-md">
//       <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

//         {/* LEFT SIDE */}
//         <div className="flex items-center gap-6">

//           <Link
//             to="/"
//             className="text-2xl font-bold tracking-wide hover:text-gray-300 transition"
//           >
//             E-Shop
//           </Link>

//           <Link
//             to="/cart"
//             className="relative hover:text-gray-300 transition"
//           >
//             Cart

//             {cartCount > 0 && (
//               <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-[2px] rounded-full">
//                 {cartCount}
//               </span>
//             )}
//           </Link>
//         </div>

//         {/* RIGHT SIDE */}
//         <div className="flex items-center gap-5 text-sm sm:text-base">
//           {userInfo ? (
//             <>
//               <span className="text-gray-300">Hi {userInfo.name}</span>

//               <Link to="/myorders" className="hover:text-gray-300 transition">
//                 My Orders
//               </Link>

//               {userInfo?.isAdmin && (
//                 <>
//                   <Link to="/admin/products" className="hover:text-gray-300 transition">
//                     Admin Products
//                   </Link>

//                   <Link to="/admin/orders" className="hover:text-gray-300 transition">
//                     Admin Orders
//                   </Link>
//                 </>
//               )}

//               <button
//                 onClick={logoutHandler}
//                 className="bg-white text-black px-4 py-1.5 rounded-lg font-medium hover:bg-gray-200 transition"
//               >
//                 Logout
//               </button>
//             </>
//           ) : (
//             <>
//               <Link to="/login" className="hover:text-gray-300 transition">
//                 Login
//               </Link>

//               <Link
//                 to="/register"
//                 className="bg-white text-black px-4 py-1.5 rounded-lg font-medium hover:bg-gray-200 transition"
//               >
//                 Register
//               </Link>
//             </>
//           )}
//         </div>
//       </div>
//     </nav>
//   );
// }

// export default Navbar;

import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

function Navbar() {
  const navigate = useNavigate();

  const { userInfo, logout } = useContext(AuthContext);
  const { cartItems } = useContext(CartContext);

  const [keyword, setKeyword] = useState("");

  const logoutHandler = () => {
    logout();
    navigate("/login");
  };

  // const submitHandler = (e) => {
  //   e.preventDefault();

  //   if (keyword.trim()) {
  //     navigate(`/?keyword=${keyword}`);
  //   } else {
  //     navigate("/");
  //   }
  // };
  const handleSearchChange = (value) => {
  setKeyword(value);

  if (value.trim()) {
    navigate(`/?keyword=${value}`);
  } else {
    navigate("/");
  }
};

  return (
    <nav className="bg-black text-white px-6 py-4 flex justify-between items-center">
      
      {/* LEFT SIDE */}
      <div className="flex items-center gap-4">
        <Link to="/" className="text-xl font-bold">
          E-Shop
        </Link>

        <Link to="/cart">
          Cart ({cartItems.reduce((a, c) => a + c.qty, 0)})
        </Link>
      </div>

      {/* CENTER SEARCH */}
      {/* <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Search products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="px-3 py-1 rounded text-black"
        /> */}
      
      {/* RIGHT SIDE */}
      <div className="flex items-center gap-4">
        {userInfo ? (
          <>
          {/* CENTER SEARCH */}
      {/* <form onSubmit={submitHandler}> */}
      <div>
        <input
          type="text"
          placeholder="Search products..."
          value={keyword}
          // onChange={(e) => setKeyword(e.target.value)}
          onChange={(e) => handleSearchChange(e.target.value)}
          className="px-3 py-1 rounded text-black"
        />
        </div>

            <span>Hi {userInfo.name}</span>

            <Link to="/myorders" className="hover:text-gray-300">
              My Orders
            </Link>

            {userInfo.isAdmin && (
              <>
                <Link to="/admin/products">Admin Products</Link>
                <Link to="/admin/orders">Admin Orders</Link>
              </>
            )}

            <button
              onClick={logoutHandler}
              className="bg-white text-black px-3 py-1 rounded"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link className="hover:text-gray-300" to="/login">
              Login
            </Link>

            <Link className="hover:text-gray-300" to="/register">
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;

// import { Link, useNavigate } from "react-router-dom";
// import { useContext, useState, useEffect } from "react";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";
// import axios from "axios";

// function Navbar() {
//   const navigate = useNavigate();

//   const { userInfo, logout } = useContext(AuthContext);
//   const { cartItems } = useContext(CartContext);

//   const [search, setSearch] = useState("");
//   const [results, setResults] = useState([]);

//   const logoutHandler = () => {
//     logout();
//     navigate("/login");
//   };

//   const cartCount = cartItems.reduce((a, c) => a + c.qty, 0);

//   // 🔍 Live search
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         if (search.trim() === "") {
//           setResults([]);
//           return;
//         }

//         const { data } = await axios.get(
//           `http://localhost:5000/api/products?keyword=${search}`
//         );

//         setResults(data.products || data);
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     const timer = setTimeout(fetchProducts, 400); // debounce
//     return () => clearTimeout(timer);
//   }, [search]);

//   return (
//     <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-md text-white px-8 py-4 flex justify-between items-center shadow-md">

//       {/* LEFT */}
//       <div className="flex items-center gap-6">
//         <Link to="/" className="text-2xl font-bold">
//           E-Shop
//         </Link>

//         <Link to="/cart" className="relative">
//           Cart
//           {cartCount > 0 && (
//             <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-[1px] rounded-full">
//               {cartCount}
//             </span>
//           )}
//         </Link>
//       </div>

//       {/* CENTER SEARCH */}
//       <div className="relative w-1/3">

//         {/* <input
//           type="text"
//           placeholder="Search products..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           className="w-full px-4 py-2 rounded-lg text-black outline-none"
//         /> */}
//         <input
//       type="text"
//          placeholder="Search products..."
//       value={search}
//        onChange={(e) => setSearch(e.target.value)}
//   onKeyDown={(e) => {
//     if (e.key === "Enter" && search.trim()) {
//       navigate(`/?keyword=${search}`);
//       setResults([]);
//     }
//   }}
//   className="w-full px-4 py-2 rounded-lg text-black outline-none"
// />


//         {/* 🔽 DROPDOWN */}
//         {results.length > 0 && (
//           <div className="absolute bg-white text-black w-full mt-1 rounded-lg shadow-lg max-h-60 overflow-y-auto z-50">

//             {results.slice(0, 5).map((product) => (
//               <div
//                 key={product._id}
//                 onClick={() => {
//                  navigate(`/?keyword=${product.name}`);
//                   setSearch("");
//                   setResults([]);
//                 }}
//                 className="flex items-center gap-3 p-3 hover:bg-gray-100 cursor-pointer border-b"
//               >
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   className="w-10 h-10 object-contain"
//                 />

//                 <span>{product.name}</span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* RIGHT */}
//       <div className="flex items-center gap-6">

//         {userInfo ? (
//           <>
//             <span className="text-gray-300">Hi {userInfo.name}</span>

//             <Link to="/myorders">My Orders</Link>

//             {userInfo.isAdmin && (
//               <>
//                 <Link to="/admin/products">Admin Products</Link>
//                 <Link to="/admin/orders">Admin Orders</Link>
//               </>
//             )}

//             <button
//               onClick={logoutHandler}
//               className="bg-white text-black px-4 py-1.5 rounded-lg"
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register">Register</Link>
//           </>
//         )}

//       </div>
//     </nav>
//   );
// }

// export default Navbar;

// import { Link, useNavigate } from "react-router-dom";
// import { useContext, useState, useEffect } from "react";
// import axios from "axios";
// import { AuthContext } from "../context/AuthContext";
// import { CartContext } from "../context/CartContext";

// function Navbar() {
//   const navigate = useNavigate();

//   const { userInfo, logout } = useContext(AuthContext);
//   const { cartItems } = useContext(CartContext);

//   const [search, setSearch] = useState("");
//   const [results, setResults] = useState([]);

//   const logoutHandler = () => {
//     logout();
//     navigate("/login");
//   };

//   // 🔥 LIVE SEARCH DROPDOWN
//   useEffect(() => {
//     const fetchResults = async () => {
//       if (!search.trim()) {
//         setResults([]);
//         return;
//       }

//       const { data } = await axios.get(
//         `http://localhost:5000/api/products?keyword=${search}`
//       );

//       setResults(data.products || data);
//     };

//     const timer = setTimeout(fetchResults, 300);
//     return () => clearTimeout(timer);
//   }, [search]);

//   return (
//     <nav className="bg-black text-white px-6 py-4 flex justify-between items-center relative">

//       {/* LEFT */}
//       <div className="flex items-center gap-4">
//         <Link to="/" className="text-xl font-bold">
//           E-Shop
//         </Link>

//         <Link to="/cart">
//           Cart ({cartItems.reduce((a, c) => a + c.qty, 0)})
//         </Link>
//       </div>

//       {/* 🔥 SEARCH BAR */}
//       <div className="relative w-96">
//         <input
//           type="text"
//           placeholder="Search products..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//           onKeyDown={(e) => {
//             if (e.key === "Enter") {
//               e.preventDefault(); // 🔥 prevents refresh
//               if (search.trim()) {
//                 // navigate(`/?keyword=${search}`);
//                 navigate(`/?keyword=${encodeURIComponent(search)}`);

//                 setResults([]);
//               }
//             }
//           }}
//           className="w-full px-4 py-2 rounded-lg text-black outline-none"
//         />

//         {results.length > 0 && (
//           <div className="absolute bg-white text-black w-full mt-1 rounded shadow max-h-60 overflow-y-auto z-50">
//             {results.map((product) => (
//               <div
//                 key={product._id}
//                 onClick={() => {
//                   navigate(`/?keyword=${product.name}`);
//                   setSearch("");
//                   setResults([]);
//                 }}
//                 className="flex items-center gap-2 p-2 hover:bg-gray-100 cursor-pointer"
//               >
//                 <img
//                   src={product.image}
//                   alt={product.name}
//                   className="w-10 h-10 object-contain"
//                 />
//                 <span>{product.name}</span>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>

//       {/* RIGHT */}
//       <div className="flex items-center gap-4">
//         {userInfo ? (
//           <>
//             <span>Hi {userInfo.name}</span>

//             <Link to="/myorders">My Orders</Link>

//             {userInfo.isAdmin && (
//               <>
//                 <Link to="/admin/products">Admin Products</Link>
//                 <Link to="/admin/orders">Admin Orders</Link>
//               </>
//             )}

//             <button
//               onClick={logoutHandler}
//               className="bg-white text-black px-3 py-1 rounded"
//             >
//               Logout
//             </button>
//           </>
//         ) : (
//           <>
//             <Link to="/login">Login</Link>
//             <Link to="/register">Register</Link>
//           </>
//         )}
//       </div>
//     </nav>
//   );
// }

// export default Navbar;
