import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.screen}>
      <View style={styles.card}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>ГГ</Text>
        </View>

        <Text style={styles.name}>Гліб Головай</Text>
        <Text style={[styles.subtitle, { marginBottom: 14 }]}>
          Frontend & Mobile Developer • Вінниця
        </Text>

        <View style={styles.tagsRow}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>React Native</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>TypeScript</Text>
          </View>
          <View style={styles.tag}>
            <Text style={styles.tagText}>UI</Text>
          </View>
        </View>

        <View style={styles.aboutBox}>
          <Text style={styles.aboutText}>
            Вивчаю розробку кросплатформних мобільних застосунків на React
            Native та Expo. Цікавлюся веб-розробкою, сучасними інтерфейсами та
            створенням власних проєктів.
          </Text>
        </View>

        <View style={styles.buttonsGroup}>
          <Button
            title="Стандартна кнопка"
            color="#2563eb"
            onPress={() => console.log("Натиснуто стандартну кнопку!")}
          />

          <TouchableOpacity
            style={styles.primaryButton}
            activeOpacity={0.8}
            onPress={() => console.log("Привіт від основної TouchableOpacity!")}
          >
            <Text style={styles.primaryButtonText}>Зв'язатися</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.outlineButton}
            activeOpacity={0.6}
            onPress={() => console.log("Натиснуто контурну кнопку!")}
          >
            <Text style={styles.outlineButtonText}>Показати привітання</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#09090b",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  card: {
    width: "92%",
    maxWidth: 400,
    backgroundColor: "#18181b",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#27272a",
    padding: 24,
    alignItems: "center",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#2563eb",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 14,
  },
  avatarText: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "700",
  },
  name: {
    color: "#fafafa",
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: 4,
  },
  subtitle: {
    color: "#a1a1aa",
    fontSize: 14,
    textAlign: "center",
  },
  tagsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
  tag: {
    backgroundColor: "#27272a",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  tagText: {
    color: "#e4e4e7",
    fontSize: 12,
    fontWeight: "600",
  },
  aboutBox: {
    width: "100%",
    backgroundColor: "#09090b",
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#27272a",
    padding: 14,
    marginBottom: 20,
  },
  aboutText: {
    color: "#d4d4d8",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "center",
  },
  buttonsGroup: {
    width: "100%",
    gap: 10,
  },
  primaryButton: {
    backgroundColor: "#fafafa",
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#09090b",
    fontSize: 15,
    fontWeight: "700",
  },
  outlineButton: {
    backgroundColor: "transparent",
    borderWidth: 2,
    borderColor: "#3f3f46",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignItems: "center",
  },
  outlineButtonText: {
    color: "#fafafa",
    fontSize: 15,
    fontWeight: "600",
  },
});
