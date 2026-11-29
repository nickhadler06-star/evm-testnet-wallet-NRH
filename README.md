# Base Sepolia wallet UI prototype

A beginner-friendly Expo React Native app that runs on the web and presents a mock Home, Receive, and Import Token experience for Base Sepolia.

## Safety and scope

- This is a UI learning prototype only. It has no wallet generation, seed phrase or private-key handling, blockchain/RPC connection, balance lookup, or transaction signing.
- All balances and token metadata are mock data. The displayed wallet address is a hard-coded example and is not a usable wallet.
- The token import screen checks only the shape of an EVM address and displays clearly labeled sample metadata. Address formatting does not establish that a token is genuine or safe.
- Do not send real assets to the sample address or enter secrets into this app.

## Run in GitHub Codespaces

1. Open the repository in a Codespace.
2. In the terminal, run `npm install`.
3. Run `npm run web`.
4. Open the forwarded port shown by Codespaces (Expo web commonly uses port 8081).

You can also run `npm start` and choose the web target from Expo's development server.

## Screens

- **Home:** mock ETH balance, sample address, and imported demo token list.
- **Receive:** sample public address, copy action, and a QR placeholder.
- **Import token:** basic address-format check, mock metadata preview, and local demo list update.
