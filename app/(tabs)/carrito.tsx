import { View, ScrollView, Image, Text, TouchableOpacity, Alert } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import styles from "@/components/styles/carritoStyles";
import { router } from "expo-router";
interface Producto {
  id: number;
  nombre: string;
  categoria: string;
  precio: number;
  cantidad: number;
  imagen: any;
}

export default function Carrito() {
  const [productos, setProductos] = useState<Producto[]>([
    {
      id: 1,
      nombre: "Power Ade",
      categoria: "Bebidas energéticas",
      precio: 30,
      cantidad: 1,
      imagen: require("../../assets/images/Power.png"),
    },
    {
      id: 2,
      nombre: "Power Ade",
      categoria: "Bebidas energéticas",
      precio: 35,
      cantidad: 2,
      imagen: require("../../assets/images/Power.png"),
    },
    {
      id: 3,
      nombre: "Power Ade",
      categoria: "Bebidas energéticas",
      precio: 45,
      cantidad: 1,
      imagen: require("../../assets/images/Power.png"),
    },
    {
      id: 4,
      nombre: "Power Ade",
      categoria: "Bebidas",
      precio: 45,
      cantidad: 1,
      imagen: require("../../assets/images/Power.png"),
    },
  ]);

  const actualizarCantidad = (id: number, cambio: number) => {
    setProductos(productos.map(producto =>
      producto.id === id
        ? { ...producto, cantidad: Math.max(1, producto.cantidad + cambio) }
        : producto
    ));
  };

  const eliminarProducto = (id: number) => {
    setProductos(productos.filter(producto => producto.id !== id));
  };

  const añadirAFavoritos = (nombre: string) => {
    Alert.alert("Favoritos", `${nombre} ha sido añadido a favoritos`);
  };

  const mostrarOpciones = (id: number, nombre: string) => {
    Alert.alert(
      "Opciones",
      `¿Qué deseas hacer con ${nombre}?`,
      [
        {
          text: "Añadir a favoritos",
          onPress: () => añadirAFavoritos(nombre),
        },
        {
          text: "Eliminar de la lista",
          onPress: () => eliminarProducto(id),
          style: "destructive",
        },
        {
          text: "Cancelar",
          style: "cancel",
        },
      ]
    );
  };

  const calcularSubtotal = () => {
    return productos.reduce((total, producto) =>
      total + (producto.precio * producto.cantidad), 0
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.root} contentContainerStyle={styles.scrollContent}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Carrito</Text>

          {productos.map((producto) => (
            <View key={producto.id} style={styles.card}>
              <Image
                source={producto.imagen}
                style={styles.productImage}
              />

              <View style={styles.productInfo}>
                <Text style={styles.productName}>{producto.nombre}</Text>
                <Text style={styles.productCategory}>{producto.categoria}</Text>

                <View style={styles.quantityRow}>
                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => actualizarCantidad(producto.id, -1)}
                  >
                    <Text style={styles.quantityButtonText}>−</Text>
                  </TouchableOpacity>

                  <Text style={styles.quantityText}>{producto.cantidad}</Text>

                  <TouchableOpacity
                    style={styles.quantityButton}
                    onPress={() => actualizarCantidad(producto.id, 1)}
                  >
                    <Text style={styles.quantityButtonText}>+</Text>
                  </TouchableOpacity>
                </View>
              </View>

              {/* Precio y menú */}
              <View style={styles.rightSection}>
                <TouchableOpacity
                  style={styles.menuButton}
                  onPress={() => mostrarOpciones(producto.id, producto.nombre)}
                >
                  <Text style={styles.menuDots}>⋮</Text>
                </TouchableOpacity>

                <Text style={styles.price}>{producto.precio * producto.cantidad}$</Text>
              </View>
            </View>
          ))}

          {/* Subtotal */}
          <View style={styles.subtotalContainer}>
            <Text style={styles.subtotalLabel}>Subtotal total</Text>
            <Text style={styles.subtotalAmount}>${calcularSubtotal()}</Text>
          </View>
        </View>
      </ScrollView>

      {/* Botón Verificar fijo */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.verifyButton} onPress={() => { router.push("/checkout") }}>
          <Text style={styles.verifyButtonText}>Verificar</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

