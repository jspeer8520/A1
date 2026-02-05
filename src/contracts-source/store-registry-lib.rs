use anchor_lang::prelude::*;
declare_id!("57BdVwNEY9mb2EGv8wkKbPiUxdBi1FAw9JHocDCe2Y2U");
#[program]
pub mod store_registry {
    use super::*;
    pub fn register(ctx: Context<Register>, tier: u8) -> Result<()> {
        require!(tier >= 1 && tier <= 6, Error::InvalidTier);
        Ok(())
    }
}
#[derive(Accounts)]
pub struct Register<'info> {
    pub owner: Signer<'info>,
}
#[error_code]
pub enum Error {
    InvalidTier,
}