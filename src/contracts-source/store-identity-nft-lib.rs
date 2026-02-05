use anchor_lang::prelude::*;
declare_id!("E8cF4DNufDQnMYyf4CcmiuJNaon6sy5D8NKX6guSDqJ4");
#[program]
pub mod store_identity_nft {
    use super::*;
    pub fn mint(ctx: Context<Mint>, tier: u8) -> Result<()> {
        require!(tier >= 1 && tier <= 6, Error::InvalidTier);
        let nft = &mut ctx.accounts.store_profile;
        nft.owner = ctx.accounts.owner.key();
        nft.tier = tier;
        nft.soulbound = true;
        Ok(())
    }
}
#[account]
pub struct StoreProfile {
    pub owner: Pubkey,
    pub tier: u8,
    pub soulbound: bool,
}
#[derive(Accounts)]
pub struct Mint<'info> {
    #[account(init, payer = owner, space = 40)]
    pub store_profile: Account<'info, StoreProfile>,
    #[account(mut)]
    pub owner: Signer<'info>,
    pub system_program: Program<'info, System>,
}
#[error_code]
pub enum Error {
    InvalidTier,
}