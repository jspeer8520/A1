#!/bin/bash

# Migration script to move contract files from dashboard to contracts folder
set -e

DASHBOARD_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
CONTRACTS_DIR="$DASHBOARD_DIR/../../contracts"

echo "========================================"
echo "OPTIK Contracts Migration"
echo "========================================"
echo ""
echo "Source: $DASHBOARD_DIR/src/contracts-source/"
echo "Destination: $CONTRACTS_DIR"
echo ""

# Create directory structure
echo "Creating directory structure..."
mkdir -p "$CONTRACTS_DIR/programs/access-control/src"
mkdir -p "$CONTRACTS_DIR/programs/store-identity-nft/src"
mkdir -p "$CONTRACTS_DIR/programs/store-registry/src"
mkdir -p "$CONTRACTS_DIR/programs/revenue-router/src"

# Copy contract files
echo "Copying contract files..."
cp "$DASHBOARD_DIR/src/contracts-source/access-control-lib.rs" "$CONTRACTS_DIR/programs/access-control/src/lib.rs"
cp "$DASHBOARD_DIR/src/contracts-source/store-identity-nft-lib.rs" "$CONTRACTS_DIR/programs/store-identity-nft/src/lib.rs"
cp "$DASHBOARD_DIR/src/contracts-source/revenue-router-lib.rs" "$CONTRACTS_DIR/programs/revenue-router/src/lib.rs"
cp "$DASHBOARD_DIR/src/contracts-source/store-registry-lib.rs" "$CONTRACTS_DIR/programs/store-registry/src/lib.rs"

# Copy config files
echo "Copying configuration files..."
cp "$DASHBOARD_DIR/src/contracts-source/Anchor.toml" "$CONTRACTS_DIR/Anchor.toml"
cp "$DASHBOARD_DIR/src/contracts-source/Cargo.toml" "$CONTRACTS_DIR/Cargo.toml"
cp "$DASHBOARD_DIR/src/contracts-source/package.json" "$CONTRACTS_DIR/package.json"

# Create Cargo.toml files for each program
for PROGRAM in access-control store-identity-nft store-registry revenue-router; do
    cat > "$CONTRACTS_DIR/programs/$PROGRAM/Cargo.toml" << EOF
[package]
name = "$PROGRAM"
version = "0.1.0"
edition = "2021"

[dependencies]
anchor-lang = { version = "0.30", features = ["init-if-needed"] }

[lib]
crate-type = ["cdylib", "rlib"]
EOF
done

echo ""
echo "========================================"
echo "✓ Migration Complete!"
echo "========================================"
echo ""
echo "Contract files are now in: $CONTRACTS_DIR"
echo ""
echo "Next steps:"
echo "1. cd $CONTRACTS_DIR"
echo "2. Install Anchor: cargo install --git https://github.com/coral-xyz/anchor anchor-cli --locked"
echo "3. Build: anchor build"
echo "4. Deploy: anchor deploy --provider.cluster devnet"
echo ""

