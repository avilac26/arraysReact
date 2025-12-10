import React from "react";
import './ListaProductos.css';
import { useState } from "react";

function ListaProductos(){
    let productos = [
        "Camisa",
        "Pantalón",
        "Chaqueta",
        "Sombrero",
        "Zapatos",
        "Cinturón"
    ];
    let productos2 = [
        {nombre: "Camisa", precio: 20, color: "Azul"},
        {nombre: "Pantalón", precio: 40, color: "Negro"},
        {nombre: "Zapatos", precio: 60, color: "Café"},
        {nombre: "Calcetas", precio: 10, color: "Blanco"},
        {nombre: "Chaqueta", precio: 80, color: "Verde"},
    ];

    const [productos3, setProductos3] = useState ( [
        {nombre: "Camisa", precio: 20, color: "Azul"},
        {nombre: "Pantalón", precio: 40, color: "Negro"},
        {nombre: "Zapatos", precio: 60, color: "Café"},
        {nombre: "Calcetas", precio: 10, color: "Blanco"},
        {nombre: "Chaqueta", precio: 80, color: "Verde"},
    ]);
    

    const eliminarUltimoProducto = () => {
        const nuevosProductos = [...productos3];
        nuevosProductos.pop();
        setProductos3(nuevosProductos);
    }

    const eliminarPrimerProducto = () => {
        const nuevosProductos = [...productos3];
        nuevosProductos.shift();
        setProductos3(nuevosProductos);
    }

    return (
        <div>
            <h2>Lista de Productos</h2>
            {productos.map( (producto) => <p>{producto}</p> )}
            <hr />
            {productos2.map( (producto) => ( 
            <div className="productos"> 
                <p>{producto.nombre}</p> 
                <p>{producto.precio}</p> 
                <p>{producto.color}</p> 
            </div> ))}
            <hr />
            <button onClick={eliminarUltimoProducto}>Eliminar último producto</button>
            <button onClick={eliminarPrimerProducto}>Eliminar primer producto</button>
            {productos3.map( (producto) => ( 
            <div> 
                <p>{producto.nombre}</p> 
                <p>{producto.precio}</p> 
                <p>{producto.color}</p> 
            </div> ))}

        </div>
    )

}
export default ListaProductos;