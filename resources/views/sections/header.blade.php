<header class="header">
  <div class="container h-(--nav-bar-height) flex items-center justify-between gap-x-4 py-4">
    <a class="brand" href="{{ home_url('/') }}" rel="home">
      <img alt="Logo {{ $siteName }}" class="h-8 object-contain" src="{{ get_theme_file_uri('/resources/images/logo.svg') }}">
    </a>

    @if (has_nav_menu('primary_navigation'))
      <nav class="nav-primary" aria-label="{{ wp_get_nav_menu_name('primary_navigation') }}">
        {!! wp_nav_menu(['theme_location' => 'primary_navigation', 'menu_class' => 'nav flex flex-row gap-8 items-center', 'echo' => false]) !!}
      </nav>
    @endif
  </div>
</header>
