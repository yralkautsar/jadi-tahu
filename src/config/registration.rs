use laravel::config::Section;

#[derive(Clone, Debug, Section)]
pub struct Registration {
    /// Lets anyone sign up. When off, only the very first account can be created.
    #[env("REGISTRATION_OPEN", default = false)]
    pub open: bool,
}
