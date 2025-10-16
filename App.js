import React from "react";
import { StyleSheet, Text, View, Image } from "react-native";

export default function App() {
  return (
    <View style={styles.container}>
      {/* Logo EMSI centré */}
      <Image
        source={{
          uri: "https://upload.wikimedia.org/wikipedia/fr/thumb/4/4c/Logo_EMSI.png/800px-Logo_EMSI.png",
        }}
        style={styles.logo}
        resizeMode="contain"
      />

      {/* Carte Étudiant */}
      <View style={styles.card}>
        {/* En-tête coloré */}
        <View style={styles.header}>
          <Text style={styles.headerText}>CARTE D'ÉTUDIANT</Text>
        </View>

        <View style={styles.cardContent}>
          {/* Photo de l'étudiant */}
          <View style={styles.photoContainer}>
            <Image
              source={{
                uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png", // Remplace par ta photo
              }}
              style={styles.photo}
            />
          </View>

          {/* Infos étudiant */}
          <View style={styles.infoContainer}>
            <Text style={styles.label}>Nom & Prénom :</Text>
            <Text style={styles.value}>Samia Benchekroun</Text>

            <Text style={styles.label}>Filière :</Text>
            <Text style={styles.value}>
              Informatique Industrielle et Réseaux
            </Text>

            <Text style={styles.label}>Année universitaire :</Text>
            <Text style={styles.value}>2024 - 2025</Text>

            <Text style={styles.label}>ID Étudiant :</Text>
            <Text style={styles.value}>EMSI-25-032</Text>
          </View>
        </View>

        {/* Pied de carte */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            ÉCOLE MAROCAINE DES SCIENCES DE L’INGÉNIEUR
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#eafbea", // vert très clair
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    width: 150,
    height: 60,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    width: 350,
    borderRadius: 15,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 8,
    overflow: "hidden",
  },
  header: {
    backgroundColor: "#27ae60", // vert principal
    paddingVertical: 8,
    alignItems: "center",
  },
  headerText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  cardContent: {
    flexDirection: "row",
    padding: 15,
  },
  photoContainer: {
    width: 100,
    height: 120,
    borderWidth: 2,
    borderColor: "#27ae60", // vert autour de la photo
    borderRadius: 10,
    overflow: "hidden",
    marginRight: 15,
  },
  photo: {
    width: "100%",
    height: "100%",
  },
  infoContainer: {
    flex: 1,
    justifyContent: "space-around",
  },
  label: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#27ae60", // texte vert
  },
  value: {
    fontSize: 14,
    color: "#333",
    marginBottom: 5,
  },
  footer: {
    backgroundColor: "#27ae60", // même vert pour le pied
    paddingVertical: 6,
    alignItems: "center",
  },
  footerText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
  },
});
