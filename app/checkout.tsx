// app/checkout.tsx
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import styles from '@/components/styles/checkoutStyles';
import { router } from 'expo-router';

export default function Checkout() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.root}>
        {/* PRIMERA SECCION */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Direccion de envio</Text>
          {/*TARJETA 1 */}
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <View style={styles.cardInfo}>
                <Text style={styles.name}>Jane Doe</Text>
                <Text style={styles.address}>3 Newbridge Court</Text>
                <Text style={styles.address}>Chino Hills, CA 91709, United States</Text>
              </View>
              <TouchableOpacity onPress={() => router.push("/addresses")}>
                <Text style={styles.changeButton}>Editar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* SEGUNDA SECCION PAYMENT */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Metodo de pago</Text>
          {/*TARJETA 2 */}
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Image
                source={require("../assets/images/Mastercard-Logo-PNG10.png")}
                style={styles.deliveryLogo}
              />
              <View style={styles.cardCenter}>
                <Text style={styles.cardNumber}>•••• •••• ••••</Text>
                <Text >3947</Text>
              </View>

              <TouchableOpacity>
                <Text style={styles.changeButton}>Editar</Text>
              </TouchableOpacity>
            </View>

          </View>
          <View style={styles.card}>
            <View style={styles.cardRow}>
              <Image
                source={require("../assets/images/PayPal-Logo-PNG2.png")}
                style={styles.deliveryLogo}
              />
              <View style={styles.cardCenter}>
                <Text style={styles.cardNumber}>•••• •••• ••••</Text>
                <Text >3947</Text>
              </View>

              <TouchableOpacity>
                <Text style={styles.changeButton}>Editar</Text>
              </TouchableOpacity>
            </View>

          </View>

        </View>

        {/*TERCERA SECCION Delivery Method Section */}


        {/*CUARTA SECCION RESUMEN */}
        <View style={styles.summarySection}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal:</Text>
            <Text style={styles.summaryValue}>112$</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Envio:</Text>
            <Text style={styles.summaryValue}>15$</Text>
          </View>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryTotal}>Total:</Text>
            <Text style={styles.summaryTotal}>127$</Text>
          </View>
        </View>

        {/* BOTON PARA CONFIRMAR*/}
        <TouchableOpacity style={styles.submitButton} onPress={() => router.push("/success")}>
          <Text style={styles.submitButtonText}>Enviar orden</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>

  );
}

