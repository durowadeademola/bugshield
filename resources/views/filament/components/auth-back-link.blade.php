{{-- Under the admin login form (AUTH_LOGIN_FORM_AFTER in AdminPanelProvider): a way back out to the
     public site, since the admin console has no sign-up of its own. --}}
<p class="bs-auth-back">
    Not an admin?
    <a href="{{ url('/') }}">Back to Bluestrike</a>
</p>
