import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <View style={styles.headerRow}>
            <Text accessibilityRole="header" style={styles.brand}>
              CampusStore
            </Text>
            <Text style={styles.location}>North Campus</Text>
          </View>

          <View style={styles.welcome}>
            <Text style={styles.tagline}>Ready for your next class?</Text>
            <Text style={styles.welcomeText}>
              Essentials for class, study breaks, and dorm life.
            </Text>
          </View>
        </View>

        <View style={styles.search}>
          <Text style={styles.searchLabel}>Search the store</Text>
          <TextInput
            accessibilityLabel="Search the store"
            autoCapitalize="none"
            placeholder="Try notebooks or water bottles"
            placeholderTextColor="#58665B"
            returnKeyType="done"
            style={styles.searchInput}
          />
        </View>

        <View style={styles.categories}>
          <Text accessibilityRole="header" style={styles.categoryHeading}>
            Shop by Category
          </Text>
          <Text style={styles.categoryIntro}>
            Browse stationery, snacks, study gear, bottles, and dorm essentials.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#F7F5EA',
  },
  content: {
    width: '100%',
    maxWidth: 560,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 36,
  },
  header: {
    gap: 24,
  },
  headerRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brand: {
    flexShrink: 1,
    color: '#152E23',
    fontSize: 23,
    fontWeight: '800',
    letterSpacing: -0.7,
  },
  location: {
    flexShrink: 1,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#E7ECDD',
    color: '#284735',
    fontSize: 13,
    fontWeight: '600',
  },
  welcome: {
    gap: 12,
    paddingHorizontal: 22,
    paddingVertical: 24,
    borderRadius: 20,
    backgroundColor: '#153D2D',
  },
  tagline: {
    maxWidth: 360,
    color: '#FFF0BE',
    fontSize: 32,
    fontWeight: '800',
    letterSpacing: -0.8,
    lineHeight: 38,
  },
  welcomeText: {
    maxWidth: 320,
    color: '#EDF2E7',
    fontSize: 16,
    lineHeight: 24,
  },
  search: {
    gap: 8,
    marginTop: 26,
  },
  searchLabel: {
    color: '#152E23',
    fontSize: 15,
    fontWeight: '700',
  },
  searchInput: {
    minHeight: 52,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#A8B9AC',
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    color: '#152E23',
    fontSize: 16,
  },
  categories: {
    gap: 8,
    marginTop: 26,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#D7DFD1',
  },
  categoryHeading: {
    color: '#152E23',
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  categoryIntro: {
    maxWidth: 380,
    color: '#46594B',
    fontSize: 16,
    lineHeight: 24,
  },
});
