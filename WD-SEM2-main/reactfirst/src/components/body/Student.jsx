import React from 'react'

// export const Student = ({id,name,marks,section}) => {   
//     // const {id,name,marks,section}=props
//     const heading={
//         color:"green"
//     }
//   return (
//     <div>
        
//     <tr>
//         <td style={{fontSize:'20px',color:'green'}}>Student ID: {id}</td>
//         <td style={{fontSize:'20px',color:'green'}}>Student Name: {name}</td>
//         <td style={{fontSize:'20px',color:'green'}}>Student Marks: {marks}</td>
//         <td style={{fontSize:'20px',color:'green'}}>Student Class: {section}</td>
//     </tr> 
//     </div>
//  )
// }

const Student = (props) => {
     const {id,name,marks,section}=props;
    return (
      <tr >
        <td >{id}</td>
        <td >{name}</td>
        <td>{marks}</td>
        <td>{section}</td>
      </tr>
  )
}


export default Student;