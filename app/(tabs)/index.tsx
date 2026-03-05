import { StyleSheet, Text, View, Image, TouchableOpacity } from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Profile</Text>

      <View style={styles.card}>
        <View style={styles.avatarFrame}>
          <Image
            source={require('../../assets/images/profile.jpg')}
            style={styles.avatar}
          />
        </View>

        <Text style={styles.name}>Ozaa</Text>
        <Text style={styles.subtext}>Student • Class X RPL 5</Text>

        <View style={styles.infoBox}>
          <View style={styles.infoRow}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>Moza Aurelia</Text>
          </View>

          <View style={styles.line} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Age</Text>
            <Text style={styles.value}>17 Years Old</Text>
          </View>

           <View style={styles.infoRow}>
            <Text style={styles.label}>Hobbies</Text>
            <Text style={styles.value}>Reading novel</Text>
          </View>

          <View style={styles.line} />

          <View style={styles.infoRow}>
            <Text style={styles.label}>Major</Text>
            <Text style={styles.value}>Software Engineering (RPL)</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#A9EEDB', // 🌿 biru tosca lembut
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#004D40', // tosca gelap untuk kontras
    marginBottom: 20,
    letterSpacing: 1,
  },
  card: {
    backgroundColor: '#E0F7F4', // putih kebiruan lembut
    borderRadius: 25,
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
    width: '100%',
    shadowColor: '#00695C',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
  },
  avatarFrame: {
    width: 140,
    height: 140,
    backgroundColor: '#20C997', // tosca segar
    borderRadius: 20,
    padding: 5,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#20C997',
    shadowOpacity: 0.4,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    marginBottom: 15,
  },
  avatar: {
    width: '100%',
    height: '100%',
    borderRadius: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#004D40',
    textAlign: 'center',
  },
  subtext: {
    fontSize: 15,
    color: '#00796B',
    marginBottom: 15,
    textAlign: 'center',
  },
  infoBox: {
    backgroundColor: '#CFF9F2',
    borderRadius: 15,
    paddingVertical: 15,
    paddingHorizontal: 18,
    width: '100%',
    marginTop: 5,
  },
  infoRow: {
    marginVertical: 6,
  },
  label: {
    fontSize: 15,
    color: '#00897B',
    fontWeight: '600',
  },
  value: {
    fontSize: 16,
    color: '#004D40',
    fontWeight: '500',
    marginTop: 2,
  },
  line: {
    height: 1,
    backgroundColor: '#B2DFDB',
    marginVertical: 6,
  },
  button: {
    backgroundColor: '#20C997',
    paddingVertical: 10,
    paddingHorizontal: 30,
    borderRadius: 20,
    marginTop: 20,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  footer: {
    marginTop: 25,
    fontSize: 14,
    color: '#004D40',
    fontStyle: 'italic',
  },
});
