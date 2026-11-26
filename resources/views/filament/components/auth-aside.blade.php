{{-- Right half of the split login/auth screens, rendered at the FOOTER hook (scoped to the auth pages in
     AdminPanelProvider) and styled by the .bs-auth-* rules in resources/css/filament/admin/theme.css
     (hidden below the lg breakpoint, where only the form shows). Drop a screenshot of the app at
     public/images/login-side.{jpg,png,webp} and it shows framed, peeking in from the right; until then
     the tagline stands in. --}}
@php
    $image = collect(['jpg', 'jpeg', 'png', 'webp'])
        ->map(fn (string $extension): string => "images/login-side.{$extension}")
        ->first(fn (string $path): bool => file_exists(public_path($path)));
@endphp

<aside class="bs-auth-aside" aria-hidden="true">
    @if ($image)
        <img src="{{ asset($image) }}" alt="" class="bs-auth-aside-shot">
    @else
        <div class="bs-auth-aside-copy">
            <p class="bs-auth-aside-title">Find bugs. Secure Africa.</p>
            <p class="bs-auth-aside-text">
                The Bluestrike admin console — programs, reports, researchers and bounty payouts in one place.
            </p>
        </div>
    @endif
</aside>
