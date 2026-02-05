#!/bin/bash
CONTRACTS_DIR="../../contracts"
echo "Creating smart contract files in $CONTRACTS_DIR..."
mkdir -p "$CONTRACTS_DIR/programs/access-control/src"
mkdir -p "$CONTRACTS_DIR/programs/store-identity-nft/src"
mkdir -p "$CONTRACTS_DIR/programs/revenue-router/src"
mkdir -p "$CONTRACTS_DIR/programs/store-registry/src"

# Create stub files
cat > "$CONTRACTS_DIR/programs/access-control/Cargo.toml" << 'EOF'
[package]
name = "access-control"
version = "0.1.0"
edition = "2021"

[dependencies]
anchor-lang = "0.30"
EOF

cat > "$CONTRACTS_DIR/Anchor.toml" << 'EOF'
[toolchain]
anchor_version = "0.30.0"
[provider]
cluster = "Devnet"
EOF

cat > "$CONTRACTS_DIR/package.json" << 'EOF'
{
  "name": "optik-contracts",
  "version": "1.0.0",
  "scripts": {
    "build": "anchor build",
    "deploy": "anchor deploy --provider.cluster devnet"
  }
}
EOF

echo "✓ Setup complete! Smart contract structure created."
