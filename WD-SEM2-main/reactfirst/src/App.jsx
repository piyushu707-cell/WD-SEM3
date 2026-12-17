// import React, { useState } from 'react'

// import Body from './body'
// import ChildrenEx from './components/ChildrenEx';

// react component is a special func that start with capital letter and also return value in jsx format that is called component

// const App=()=> {


//   // let lang=["Java","c++","Python","Mojo"]
//   // return (
//   //   <div>
//   //     <h1>Welocme to react</h1>
//   //     {lang.map((value, index) => (
//   //       <li key={index}>{index}.{value}</li>
//   //     ))}
//   //   </div>

// //   function handleClick() {
// //   alert("Click Me");
// // }

// // return (
// //   <div>
// //     <button onClick={handleClick}>
// //       Click Me
// //     </button>
// //   </div>
// // );
   
//   // return(
//   // <div>
//   //   //In React, onClick expects a function, not the result of calling a function.
//   //    <button onClick={()=>{alert("click in Alert")}}>
//   //     Click Me
//   //    </button>
//   // </div>
//   // ) 

//   // for change in variable  
//   // const[name,setName]=useState("Blah Blah");

//   // for change in object and array
//   let initName={
//     id:1,
//     name:"pranay"
//   }
//   const [nameObj,setName]=useState(initName);
  
//   // Array
//   let arr=[1,2,3,4,5,6,7,8,9,10]


//   // function changeNum(num){

//   // }
// function changeName(newName){
//    console.log(nameObj);
//    setName({...nameObj,name:newName});
//    console.log(nameObj);

//     // setName("pranay")
// }
// console.log(nameObj);

//    return(
//   <div>
//     <h1>Name:{name}</h1>
//      <button onClick={()=>changeName("Pranay")}>
//       Change Name
//      </button>
//   </div>
//   )  

// }



//  const App = () => {
//   const[numbers,setNumber]=useState([1,2,3,4,5,6]); 
//   const plusTwo=()=>{
//           let temNum=[]

//           numbers.map((num,index)=>{
//             temNum[index]=num+2
//           })
//           setNumbers(temNum)
//   }
//    return ( 
//        <div>
       
//         <h2>List of Numbers: </h2>
//         {
//           numbers.map((num,index)=> <h2 key={index}>{num}</h2>)
//         }
//         <button onClick={plusTwo}>click</button>
//    </div>
//   )
// }



// const App = () => {
//   return (
//     <div className='container'>
//         <ChildrenEx info={"Children Componenet"}>
//             <h4>This is information inside COmponent as tag</h4>
//         </ChildrenEx>
//     </div>
//   )
// }

// import Registration from './components/Registration'
// import Header from './components/header/header';
// const App = () => {
//   return (
//     <div className='container'>
//       <Header/>
//       <Registration/>
//       <Footer/>
//     </div>
//   )
// }

// import { BrowserRouter,Routes,Route } from 'react-router-dom'
// import Product from './components/Product'
// import Home from './components/Home'

// const App = () => {
//   return (
//     //  <BrowserRouter>
//     //   <Routes>
//     //     <Route path="/product/:pid" element={<Product />} />
//     //   </Routes>
//     // </BrowserRouter>
//     <Home/>
//   )
// }



// export default App;

// import { useEffect, useState } from "react";

// import Navbar from "./components/fakeapi/Navbar";
// import ProductCard from "./components/fakeapi/Card";
// import Cart from "./components/fakeapi/Cart";

// function App() {

//   // Products received from API
//   const [products, setProducts] = useState([]);

//   // Products added to cart
//   const [cart, setCart] = useState([]);

//   // Search text
//   const [search, setSearch] = useState("");

//   // Cart open/close
//   const [isCartOpen, setIsCartOpen] = useState(false);

//   // Loading
//   const [loading, setLoading] = useState(true);

//   // Error
//   const [error, setError] = useState("");

//   // -------------------------
//   // FETCH PRODUCTS
//   // -------------------------

//   useEffect(() => {

//     const fetchProducts = async () => {

//       try {

//         const response = await fetch(
//           "https://dummyjson.com/products"
//         );

//         if (!response.ok) {
//           throw new Error("Failed to fetch products");
//         }

//         const data = await response.json();

//         setProducts(data.products);

//       } catch (error) {

//         setError(error.message);

//       } finally {

//         setLoading(false);

//       }

//     };

//     fetchProducts();

//   }, []);

//   // -------------------------
//   // ADD TO CART
//   // -------------------------

//   const addToCart = (product) => {

//     setCart((previousCart) => {

//       const existingProduct = previousCart.find(
//         (item) => item.id === product.id
//       );

//       // Product already exists
//       if (existingProduct) {

//         return previousCart.map((item) =>
//           item.id === product.id
//             ? {
//                 ...item,
//                 quantity: item.quantity + 1,
//               }
//             : item
//         );

//       }

//       // Product doesn't exist
//       return [
//         ...previousCart,
//         {
//           ...product,
//           quantity: 1,
//         },
//       ];

//     });

//   };

//   // -------------------------
//   // INCREASE QUANTITY
//   // -------------------------

//   const increaseQuantity = (id) => {

//     setCart((previousCart) =>
//       previousCart.map((item) =>
//         item.id === id
//           ? {
//               ...item,
//               quantity: item.quantity + 1,
//             }
//           : item
//       )
//     );

//   };

//   // -------------------------
//   // DECREASE QUANTITY
//   // -------------------------

//   const decreaseQuantity = (id) => {

//     setCart((previousCart) =>
//       previousCart
//         .map((item) =>
//           item.id === id
//             ? {
//                 ...item,
//                 quantity: item.quantity - 1,
//               }
//             : item
//         )
//         .filter((item) => item.quantity > 0)
//     );

//   };

//   // -------------------------
//   // REMOVE FROM CART
//   // -------------------------

//   const removeFromCart = (id) => {

//     setCart((previousCart) =>
//       previousCart.filter(
//         (item) => item.id !== id
//       )
//     );

//   };

//   // -------------------------
//   // SEARCH
//   // -------------------------

//   const filteredProducts = products.filter((product) =>
//     product.title
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   // -------------------------
//   // LOADING
//   // -------------------------

//   if (loading) {

//     return (
//       <div className="flex min-h-screen items-center justify-center">

//         <h1 className="text-2xl font-bold">
//           Loading products...
//         </h1>

//       </div>
//     );

//   }

//   // -------------------------
//   // ERROR
//   // -------------------------

//   if (error) {

//     return (
//       <div className="flex min-h-screen items-center justify-center">

//         <h1 className="text-xl text-red-500">
//           {error}
//         </h1>

//       </div>
//     );

//   }

//   // -------------------------
//   // UI
//   // -------------------------

//   return (
//     <div className="min-h-screen bg-gray-100">

//       {/* Navbar */}

//       <Navbar
//         cart={cart}
//         openCart={() => setIsCartOpen(true)}
//       />

//       {/* Main */}

//       <main className="mx-auto max-w-7xl p-6">

//         {/* Heading */}

//         <h1 className="mb-8 text-center text-4xl font-bold text-gray-800">
//           Our Products
//         </h1>

//         {/* Search */}

//         <div className="mx-auto mb-8 max-w-xl">

//           <input
//             type="text"
//             placeholder="Search products..."
//             value={search}
//             onChange={(e) =>
//               setSearch(e.target.value)
//             }
//             className="w-full rounded-xl border border-gray-300 bg-white px-5 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
//           />

//         </div>

//         {/* Products */}

//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

//           {filteredProducts.map((product) => (

//             <ProductCard
//               key={product.id}
//               product={product}
//               addToCart={addToCart}
//             />

//           ))}

//         </div>

//       </main>

//       {/* Cart */}

//       {isCartOpen && (

//         <Cart
//           cart={cart}
//           closeCart={() =>
//             setIsCartOpen(false)
//           }
//           increaseQuantity={increaseQuantity}
//           decreaseQuantity={decreaseQuantity}
//           removeFromCart={removeFromCart}
//         />

//       )}

//     </div>
//   );
// }

// export default App;

import React, { useEffect, useState } from "react";

const App = () => {
  const [users, setUsers] = useState([]);

  const getApi = async () => {
    try {
      const response = await fetch("http://localhost:5000/users");
      const jsonData = await response.json();

      setUsers(jsonData);
    } catch (error) {
      console.log(error.message);
    }
  };

  // ADD USER
  const addUser = async (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);

    const id = formData.get("id");
    const name = formData.get("name");
    const address = formData.get("address");

    const newUser = {
      id: Number(id),
      name: name,
      address: address,
    };

    try {
      const response = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newUser),
      });

      const data = await response.json();

      console.log(data);

      getApi();
      e.target.reset();
    } catch (error) {
      console.log(error.message);
    }
  };


  const deleteUser = async (id) => {
    try {
      const response = await fetch(
        `http://localhost:5000/users/${id}`,
        {
          method: "DELETE",
        }
      );

      if (response.ok) {
        console.log("User deleted successfully");

        getApi();
      }
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    getApi();
  }, []);

  return (
    <div>
      <form onSubmit={addUser}>
        <input
          type="text"
          name="name"
          placeholder="Enter user name"
        />

        <input
          type="text"
          name="address"
          placeholder="Enter address"
        />

        <button type="submit">Add User</button>
      </form>

      <br />

      {/* TABLE */}
      <table border="1">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Address</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.address}</td>

              <td>
                <button onClick={() => deleteUser(user.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default App;