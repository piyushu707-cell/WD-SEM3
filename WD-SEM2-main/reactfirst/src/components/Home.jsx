// import React, { useReducer } from 'react'

// const Home = () => {
//     const initialState={
//         count:0
//     }
//     const reduce=(state,action)=>{

//     }
//     const [state,dispatch]=useReducer(reduce,initialState)
//   return (
//     <div>Home</div>
//   )
// }

// export default Home

// import React from 'react'
//   const[count,setCount]=useState(0)
//   const[num,setNum]=useState(0)
//   const getDouble=()=>{
//       for(let i=1;i<100000;i++){
//           return num *2
//       }
//     }
// const Home = () => {
//   return (
//     <div>
//       <h2>use of useMemo and useCallback Hook</h2>
//       <h2>Count:{count}</h2>
//       <button className='btn btn-primary' onClick={()=>setCount(count+1)}>Inc </button>
//       <h2>
//         Double of {num}
//       </h2>
//     </div>
//   )
// }

// export default Home

// import React from 'react'

// const Home = () => {
//   const[count,setcount]=useState(0);
//   const getMsg=()=>{
//     alert("This is get Message Function")
//   }
//   return (
//     <div>
//       <h2>
//         Count:{count}
//       </h2>
//       <button className='btn btn-primary'
//     </div>
//   )
// }

// export default Home


// import { useEffect, useState } from "react";

// function Home() {

//     const [products, setProducts] = useState([]);

//     useEffect(() => {

//         const fetchProducts = async () => {
//             try {

//                 const response = await fetch(
//                     "https://dummyjson.com/products"
//                 );

//                 const data = await response.json();

//                 setProducts(data.products);

//             } catch (error) {
//                 console.log(error);
//             }
//         };

//         fetchProducts();

//     }, []);

//     return (
//         <div className="container">

//             <h1>Products</h1>

//             <table border="1">

//                 <thead>
//                     <tr>
//                         <th>ID</th>
//                         <th>Title</th>
//                         <th>Category</th>
//                         <th>Price</th>
//                         <th>Rating</th>
//                         <th>Stock</th>
//                     </tr>
//                 </thead>

//                 <tbody>

//                     {products.map((product) => (

//                         <tr key={product.id}>

//                             <td>{product.id}</td>

//                             <td>{product.title}</td>

//                             <td>{product.category}</td>

//                             <td>${product.price}</td>

//                             <td>{product.rating}</td>

//                             <td>{product.stock}</td>

//                         </tr>

//                     ))}

//                 </tbody>

//             </table>

//         </div>
//     );
// }

// export default Home;


// import { useEffect, useState } from "react";

// function Home() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await fetch(
//           "https://dummyjson.com/products"
//         );

//         const data = await response.json();

//         setProducts(data.products);
//       } catch (error) {
//         console.log(error);
//       }
//     };

//     fetchProducts();
//   }, []);

//   return (
//     <div className="min-h-screen bg-gray-100 p-8">

//       {/* Heading */}
//       <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
//         Product List
//       </h1>

//       {/* Table Container */}
//       <div className="max-w-6xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden">

//         <div className="overflow-x-auto">

//           <table className="w-full">

//             {/* Header */}
//             <thead className="bg-gray-800 text-white">
//               <tr>
//                 <th className="px-6 py-4 text-left">
//                   ID
//                 </th>

//                 <th className="px-6 py-4 text-left">
//                   Product
//                 </th>

//                 <th className="px-6 py-4 text-left">
//                   Category
//                 </th>

//                 <th className="px-6 py-4 text-left">
//                   Price
//                 </th>

//                 <th className="px-6 py-4 text-left">
//                   Rating
//                 </th>

//                 <th className="px-6 py-4 text-left">
//                   Stock
//                 </th>
//               </tr>
//             </thead>

//             {/* Body */}
//             <tbody>

//               {products.map((product) => (
//                 <tr
//                   key={product.id}
//                   className="border-b hover:bg-gray-50 transition"
//                 >

//                   <td className="px-6 py-4">
//                     {product.id}
//                   </td>

//                   <td className="px-6 py-4 font-semibold text-gray-800">
//                     {product.title}
//                   </td>

//                   <td className="px-6 py-4">
//                     <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
//                       {product.category}
//                     </span>
//                   </td>

//                   <td className="px-6 py-4 font-medium">
//                     ${product.price}
//                   </td>

//                   <td className="px-6 py-4">
//                     ⭐ {product.rating}
//                   </td>

//                   <td className="px-6 py-4">

//                     {product.stock > 10 ? (
//                       <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
//                         In Stock
//                       </span>
//                     ) : (
//                       <span className="bg-red-100 text-red-700 px-3 py-1 rounded-full text-sm font-medium">
//                         Low Stock
//                       </span>
//                     )}

//                   </td>

//                 </tr>
//               ))}

//             </tbody>

//           </table>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Home;

// import { useEffect, useState } from "react";

// function Home() {
//   const [recipes, setRecipes] = useState([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchRecipes = async () => {
//       try {
//         const response = await fetch(
//           "https://dummyjson.com/recipes"
//         );

//         const data = await response.json();

//         setRecipes(data.recipes);
//       } catch (error) {
//         console.log(error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchRecipes();
//   }, []);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-slate-100">
//         <p className="text-xl font-semibold text-slate-600">
//           Loading recipes...
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-slate-100 p-6 md:p-10">

//       {/* Page Heading */}
//       <div className="max-w-7xl mx-auto mb-8">

//         <h1 className="text-3xl md:text-4xl font-bold text-slate-800">
//           Recipe Dashboard
//         </h1>

//         <p className="text-slate-500 mt-2">
//           Explore delicious recipes from around the world
//         </p>

//       </div>

//       {/* Table Card */}
//       <div className="max-w-7xl mx-auto bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">

//         {/* Table Header */}
//         <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">

//           <div>
//             <h2 className="text-xl font-semibold text-slate-800">
//               All Recipes
//             </h2>

//             <p className="text-sm text-slate-500 mt-1">
//               {recipes.length} recipes available
//             </p>
//           </div>

//         </div>

//         {/* Responsive Table */}
//         <div className="overflow-x-auto">

//           <table className="w-full text-sm">

//             {/* Table Head */}
//             <thead className="bg-slate-50 border-b border-slate-200">

//               <tr>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   #
//                 </th>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   Recipe
//                 </th>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   Cuisine
//                 </th>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   Difficulty
//                 </th>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   Time
//                 </th>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   Servings
//                 </th>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   Calories
//                 </th>

//                 <th className="px-6 py-4 text-left font-semibold text-slate-600">
//                   Rating
//                 </th>

//               </tr>

//             </thead>

//             {/* Table Body */}
//             <tbody className="divide-y divide-slate-100">

//               {recipes.map((recipe) => (

//                 <tr
//                   key={recipe.id}
//                   className="hover:bg-slate-50 transition duration-200"
//                 >

//                   {/* ID */}
//                   <td className="px-6 py-4 text-slate-500 font-medium">
//                     #{recipe.id}
//                   </td>

//                   {/* Recipe */}
//                   <td className="px-6 py-4">

//                     <div className="flex items-center gap-4">

//                       <img
//                         src={recipe.image}
//                         alt={recipe.name}
//                         className="w-14 h-14 rounded-xl object-cover shadow-sm"
//                       />

//                       <div>

//                         <p className="font-semibold text-slate-800">
//                           {recipe.name}
//                         </p>

//                         <p className="text-xs text-slate-400 mt-1">
//                           {recipe.mealType.join(", ")}
//                         </p>

//                       </div>

//                     </div>

//                   </td>

//                   {/* Cuisine */}
//                   <td className="px-6 py-4">

//                     <span className="inline-flex px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-semibold">
//                       {recipe.cuisine}
//                     </span>

//                   </td>

//                   {/* Difficulty */}
//                   <td className="px-6 py-4">

//                     {recipe.difficulty === "Easy" ? (

//                       <span className="inline-flex px-3 py-1 rounded-full bg-green-50 text-green-700 text-xs font-semibold">
//                         Easy
//                       </span>

//                     ) : (

//                       <span className="inline-flex px-3 py-1 rounded-full bg-yellow-50 text-yellow-700 text-xs font-semibold">
//                         Medium
//                       </span>

//                     )}

//                   </td>

//                   {/* Time */}
//                   <td className="px-6 py-4 text-slate-600">

//                     <span className="font-medium">
//                       {recipe.prepTimeMinutes +
//                         recipe.cookTimeMinutes}
//                     </span>

//                     <span className="text-slate-400 ml-1">
//                       min
//                     </span>

//                   </td>

//                   {/* Servings */}
//                   <td className="px-6 py-4 text-slate-600">
//                     {recipe.servings}
//                   </td>

//                   {/* Calories */}
//                   <td className="px-6 py-4 text-slate-600">
//                     {recipe.caloriesPerServing}
//                     <span className="text-xs text-slate-400 ml-1">
//                       kcal
//                     </span>
//                   </td>

//                   {/* Rating */}
//                   <td className="px-6 py-4">

//                     <div className="flex items-center gap-1">

//                       <span className="text-yellow-500">
//                         ★
//                       </span>

//                       <span className="font-semibold text-slate-700">
//                         {recipe.rating}
//                       </span>

//                       <span className="text-xs text-slate-400">
//                         ({recipe.reviewCount})
//                       </span>

//                     </div>

//                   </td>

//                 </tr>

//               ))}

//             </tbody>

//           </table>

//         </div>

//       </div>

//     </div>
//   );
// }

// export default Home;

