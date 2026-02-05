use anchor_lang::prelude::*;
declare_id!("HV82pihSHpdwSYYxTmbgtiJV7AWE7eBPKy1GWf45nGEM");
#[program]
pub mod access_control {
    use super::*;
    pub fn initialize_roles(ctx: Context<InitializeRoles>) -> Result<()> {
        let access = &mut ctx.accounts.access_control;
        access.owner = ctx.accounts.owner.key();
        Ok(())
    }
}
#[account]
pub struct AccessControl {
    pub owner: Pubkey,
}
#[derive(Accounts)]
pub struct InitializeRoles<'info> {
    #[account(init, payer = owner, space = 40)]
    pub access_control: Account<'info, AccessControl>,
    #[account(mut)]
    pub owner: Signer<'info>,
    pub system_program: Program<'info, System>,
}