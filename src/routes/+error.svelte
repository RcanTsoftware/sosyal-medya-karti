<script>
    import { browser } from "$app/environment";
    let isDark = $state(true);

    $effect(() => {
        if (browser) {
            const savedTheme = localStorage.getItem("isDark");
            if (savedTheme !== null) {
                isDark = JSON.parse(savedTheme);
            }
        }
    });
</script>

<div
    class="min-h-screen flex items-center justify-center bg-gray-900 text-white p-6"
>
    <div class="text-center">
        <h1 class="text-6xl font-bold mb-4">404</h1>
        <p class="mb-6">Sayfa bulunamadı.</p>
        <a href="/" class="bg-blue-600 px-6 py-2 rounded-lg">Ana Sayfaya Dön</a>
    </div>
</div>
