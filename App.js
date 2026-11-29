import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import {
  Alert,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const DEMO_ADDRESS = '0x1234567890abcdef1234567890abcdef12345678';
const BASE_TESTNET = 'Base Sepolia';

function Button({ title, onPress, secondary = false }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        secondary && styles.secondaryButton,
        pressed && styles.buttonPressed,
      ]}
    >
      <Text style={[styles.buttonText, secondary && styles.secondaryButtonText]}>{title}</Text>
    </Pressable>
  );
}

function App() {
  const [screen, setScreen] = useState('Home');
  const [contractAddress, setContractAddress] = useState('');
  const [tokenPreview, setTokenPreview] = useState(null);
  const [tokens, setTokens] = useState([]);
  const [message, setMessage] = useState('');

  const showScreen = (nextScreen) => {
    setScreen(nextScreen);
    setMessage('');
  };

  const checkAddress = () => {
    const normalized = contractAddress.trim();
    if (!/^0x[a-fA-F0-9]{40}$/.test(normalized)) {
      setTokenPreview(null);
      setMessage('Enter a valid-looking 42-character EVM address beginning with 0x.');
      return;
    }
    setMessage('');
    // Demo metadata only: an address format check does not verify a token or its safety.
    setTokenPreview({ address: normalized, name: 'Example Token', symbol: 'EXM', decimals: 18 });
  };

  const importToken = () => {
    if (!tokenPreview) return;
    const alreadyAdded = tokens.some(
      (token) => token.address.toLowerCase() === tokenPreview.address.toLowerCase(),
    );
    if (!alreadyAdded) setTokens((current) => [...current, tokenPreview]);
    setTokenPreview(null);
    setContractAddress('');
    setMessage(alreadyAdded ? 'This demo token is already in your list.' : 'Demo token added. No blockchain lookup was made.');
  };

  const copyAddress = async () => {
    try {
      if (Platform.OS === 'web' && globalThis.navigator?.clipboard) {
        await globalThis.navigator.clipboard.writeText(DEMO_ADDRESS);
        setMessage('Sample address copied. This is not a real wallet.');
      } else {
        setMessage('Sample address: ' + DEMO_ADDRESS);
      }
    } catch {
      setMessage('Sample address: ' + DEMO_ADDRESS);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar style="dark" />
      <ScrollView contentContainerStyle={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>Pocket EVM</Text>
            <Text style={styles.subtitle}>A wallet UI learning prototype</Text>
          </View>
          <View style={styles.networkBadge}><Text style={styles.networkText}>{BASE_TESTNET}</Text></View>
        </View>

        <View style={styles.demoNotice}>
          <Text style={styles.demoNoticeText}>DEMO ONLY · TESTNET CONCEPT · NO REAL FUNDS</Text>
          <Text style={styles.demoCopy}>Uses sample data only. No wallet keys, blockchain calls, or transaction signing.</Text>
        </View>

        <View style={styles.tabs}>
          {['Home', 'Receive', 'Import token'].map((tab) => (
            <Pressable key={tab} onPress={() => showScreen(tab)} style={[styles.tab, screen === tab && styles.activeTab]}>
              <Text style={[styles.tabText, screen === tab && styles.activeTabText]}>{tab}</Text>
            </Pressable>
          ))}
        </View>

        {screen === 'Home' && (
          <View>
            <Text style={styles.eyebrow}>YOUR TEST WALLET</Text>
            <Text style={styles.heading}>Home</Text>
            <View style={styles.balanceCard}>
              <Text style={styles.cardLabel}>ETH balance · sample</Text>
              <Text style={styles.balance}>0.42 ETH</Text>
              <Text style={styles.muted}>Base Sepolia · mock value, not fetched</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Wallet address</Text>
              <Text style={styles.address}>{DEMO_ADDRESS.slice(0, 8)}…{DEMO_ADDRESS.slice(-6)}</Text>
              <Text style={styles.muted}>Example address only—not generated or controlled by this app.</Text>
            </View>
            <View style={styles.row}>
              <Button title="Receive" onPress={() => showScreen('Receive')} />
              <Button title="Import token" secondary onPress={() => showScreen('Import token')} />
            </View>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Tokens</Text>
              {tokens.length === 0 ? (
                <Text style={styles.muted}>No demo tokens yet. Add one with a sample contract address.</Text>
              ) : tokens.map((token) => (
                <View key={token.address} style={styles.tokenRow}>
                  <View><Text style={styles.tokenName}>{token.name}</Text><Text style={styles.muted}>{token.symbol} · {token.address.slice(0, 6)}…{token.address.slice(-4)}</Text></View>
                  <Text style={styles.muted}>—</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {screen === 'Receive' && (
          <View>
            <Text style={styles.eyebrow}>GET TESTNET ASSETS</Text>
            <Text style={styles.heading}>Receive</Text>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Sample public address</Text>
              <View style={styles.addressBox}><Text selectable style={styles.addressFull}>{DEMO_ADDRESS}</Text></View>
              <Button title="Copy sample address" onPress={copyAddress} />
              <Text style={styles.warning}>Only use Base Sepolia test assets with this demo. This address is hard-coded sample data; do not send funds to it.</Text>
            </View>
            <View style={styles.qrPlaceholder}><Text style={styles.qrIcon}>▦</Text><Text style={styles.muted}>QR code placeholder</Text></View>
          </View>
        )}

        {screen === 'Import token' && (
          <View>
            <Text style={styles.eyebrow}>CUSTOM ASSET · BASE SEPOLIA</Text>
            <Text style={styles.heading}>Import token</Text>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>Contract address</Text>
              <Text style={styles.muted}>Enter an ERC-20 contract address to preview mock token details.</Text>
              <TextInput
                accessibilityLabel="Token contract address"
                autoCapitalize="none"
                autoCorrect={false}
                onChangeText={(value) => { setContractAddress(value); setTokenPreview(null); setMessage(''); }}
                placeholder="0x…"
                placeholderTextColor="#8b95a5"
                style={styles.input}
                value={contractAddress}
              />
              <Button title="Check address format" onPress={checkAddress} />
              {tokenPreview && (
                <View style={styles.preview}>
                  <Text style={styles.sectionTitle}>Demo preview (not verified)</Text>
                  <Text style={styles.tokenName}>{tokenPreview.name} ({tokenPreview.symbol})</Text>
                  <Text style={styles.muted}>Decimals: {tokenPreview.decimals}</Text>
                  <Text selectable style={styles.address}>{tokenPreview.address}</Text>
                  <Text style={styles.warning}>This app has not looked up the contract. A valid-looking address does not mean a token is legitimate or safe.</Text>
                  <Button title="Add to demo list" onPress={importToken} />
                </View>
              )}
              {!!message && <Text accessibilityLiveRegion="polite" style={styles.message}>{message}</Text>}
              {!tokenPreview && <Text style={styles.helper}>This prototype validates only the address format. It does not query Base Sepolia or verify token metadata.</Text>}
            </View>
          </View>
        )}

        {screen !== 'Import token' && !!message && <Text accessibilityLiveRegion="polite" style={styles.message}>{message}</Text>}
        <Text style={styles.footer}>Learning prototype · Do not use with real assets</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f5f7fb' },
  page: { width: '100%', maxWidth: 760, alignSelf: 'center', padding: 24, paddingBottom: 48 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, gap: 12 },
  brand: { color: '#172033', fontSize: 22, fontWeight: '800' },
  subtitle: { color: '#687386', fontSize: 13, marginTop: 3 },
  networkBadge: { backgroundColor: '#e7edff', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 8 },
  networkText: { color: '#334ea3', fontSize: 12, fontWeight: '700' },
  demoNotice: { backgroundColor: '#fff5dc', borderColor: '#f1d48b', borderWidth: 1, borderRadius: 12, padding: 14, marginBottom: 20 },
  demoNoticeText: { color: '#795700', fontSize: 11, fontWeight: '800', letterSpacing: 0.5 },
  demoCopy: { color: '#795700', fontSize: 13, marginTop: 5, lineHeight: 19 },
  tabs: { flexDirection: 'row', backgroundColor: '#e9edf4', borderRadius: 12, padding: 4, marginBottom: 26 },
  tab: { flex: 1, paddingVertical: 11, alignItems: 'center', borderRadius: 9 },
  activeTab: { backgroundColor: '#fff', shadowColor: '#14213d', shadowOpacity: 0.08, shadowRadius: 5, elevation: 2 },
  tabText: { color: '#657084', fontSize: 13, fontWeight: '600' },
  activeTabText: { color: '#263f91' },
  eyebrow: { color: '#687386', fontSize: 11, letterSpacing: 1.1, fontWeight: '700', marginBottom: 6 },
  heading: { color: '#172033', fontSize: 30, fontWeight: '800', marginBottom: 18 },
  balanceCard: { backgroundColor: '#263f91', borderRadius: 18, padding: 22, marginBottom: 14 },
  cardLabel: { color: '#d7e0ff', fontSize: 13 },
  balance: { color: '#fff', fontSize: 36, fontWeight: '800', marginVertical: 8 },
  muted: { color: '#687386', fontSize: 13, lineHeight: 20 },
  balanceCard: { backgroundColor: '#263f91', borderRadius: 18, padding: 22, marginBottom: 14 },
  card: { backgroundColor: '#fff', borderRadius: 16, padding: 18, marginBottom: 14, borderWidth: 1, borderColor: '#e6eaf1' },
  sectionTitle: { color: '#202b3c', fontSize: 16, fontWeight: '700', marginBottom: 9 },
  address: { color: '#34466d', fontSize: 14, fontWeight: '700', marginBottom: 6 },
  row: { flexDirection: 'row', gap: 10, marginBottom: 14 },
  button: { backgroundColor: '#304ca2', minHeight: 46, paddingHorizontal: 16, paddingVertical: 13, borderRadius: 11, alignItems: 'center', justifyContent: 'center', flex: 1, marginTop: 12 },
  secondaryButton: { backgroundColor: '#edf1ff', borderWidth: 1, borderColor: '#d8e0ff' },
  buttonPressed: { opacity: 0.78 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 14 },
  secondaryButtonText: { color: '#30478f' },
  tokenRow: { borderTopWidth: 1, borderTopColor: '#edf0f5', paddingTop: 12, marginTop: 12, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  tokenName: { color: '#202b3c', fontWeight: '700', fontSize: 15, marginBottom: 3 },
  addressBox: { backgroundColor: '#f5f7fb', borderRadius: 10, padding: 12, marginVertical: 12 },
  addressFull: { color: '#34466d', fontSize: 13, lineHeight: 20 },
  warning: { color: '#805d08', backgroundColor: '#fff5dc', padding: 12, borderRadius: 10, fontSize: 13, lineHeight: 19, marginTop: 14 },
  qrPlaceholder: { alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff', borderRadius: 16, borderWidth: 1, borderColor: '#e6eaf1', borderStyle: 'dashed', minHeight: 150 },
  qrIcon: { color: '#8792a5', fontSize: 46, marginBottom: 3 },
  input: { borderWidth: 1, borderColor: '#cfd6e2', borderRadius: 10, paddingHorizontal: 13, paddingVertical: 12, marginTop: 15, color: '#202b3c', fontSize: 14, backgroundColor: '#fff' },
  preview: { borderTopWidth: 1, borderTopColor: '#e8ecf2', marginTop: 18, paddingTop: 17 },
  helper: { color: '#687386', fontSize: 12, lineHeight: 18, marginTop: 14 },
  message: { color: '#34466d', backgroundColor: '#eaf0ff', padding: 12, borderRadius: 10, marginTop: 12, fontSize: 13, lineHeight: 19 },
  footer: { color: '#8992a1', textAlign: 'center', fontSize: 12, marginTop: 28 },
});

export default App;
