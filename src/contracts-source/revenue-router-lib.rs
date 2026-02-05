use anchor_lang::prelude::*;
declare_id!("8krB4czBiQnR7BvuYvwYarHfUjVH6YszSbRoxphwjrhr");
const OPTIK_FEE: u16 = 200;
#[program]
pub mod revenue_router {
    use super::*;
    pub fn route(ctx: Context<Route>, amount: u64, tier: u8) -> Result<()> {
        require!(tier >= 1 && tier <= 6, Error::InvalidTier);
        let fee = (amount as u128).checked_mul(OPTIK_FEE as u128).ok_or(Error::Overflow)?.checked_div(10000).ok_or(Error::Overflow)? as u64;
        emit!(Routed { amount, fee, tier });
        Ok(())
    }
}
#[derive(Accounts)]
pub struct Route<'info> {
    pub merchant: Signer<'info>,
}
#[event]
pub struct Routed {
    pub amount: u64,
    pub fee: u64,
    pub tier: u8,
}
#[error_code]
pub enum Error {
    InvalidTier,
    Overflow,
}