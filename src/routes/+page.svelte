<script>
    // Svelte 5'in sihirli değneği: Veriyi izlemeye alıyoruz
    // Aktif dil durumunu tutan reaktif değişkenimiz (Varsayılan olarak 'tr')
    let mevcutDil = $state("tr");

    // Dil değiştirme fonksiyonu
    function dilDegistir() {
        mevcutDil = mevcutDil === "tr" ? "en" : "tr";
    }

    const diller = {
        tr: {
            // YENİ: Fotoğrafı buraya ekledik
            fotograf: "/images/rcant.png", // Eğer senin klasöründe ismi farklıysa (örneğin avatar.png) onu yazabilirsin
            isim: "Remzi Can Tatlıcı",
            lokasyon: "İstanbul, Türkiye",
            biyo: '"Teknik Yazılım Uzmanı"',
            paylasButon: "Profili Paylaş",
            sayacMetni: "Dünya çapında",
            sayacSonu: "kez görüntülendi",
            sosyalMedya: [
                { ad: "GitHub", link: "https://github.com/RcanTsoftware" },
                { ad: "Frontend Mentor", link: "https://frontendmentor.io" },
                {
                    ad: "LinkedIn",
                    link: "https://www.linkedin.com/in/remzi-can-tatlici/",
                },
                { ad: "X", link: "https://twitter.com" },
                {
                    ad: "Instagram",
                    link: "https://www.instagram.com/remzicantatlici04?igsh=YXBpaHhmbHkweHFs",
                },
            ],
        },
        en: {
            // YENİ: Fotoğrafı buraya da ekledik
            fotograf: "images/rcant.png",
            isim: "Remzi Can Tatlıcı",
            lokasyon: "İstanbul, Türkiye",
            biyo: '"Technical Software Specialist"',
            paylasButon: "Share Profile",
            sayacMetni: "Viewed",
            sayacSonu: "times worldwide",
            sosyalMedya: [
                { ad: "GitHub", link: "https://github.com/RcanTsoftware" },
                { ad: "Frontend Mentor", link: "https://frontendmentor.io" },
                {
                    ad: "LinkedIn",
                    link: "https://www.linkedin.com/in/remzi-can-tatlici/",
                },
                {
                    ad: "X",
                    link: "https://www.instagram.com/remzicantatlici04?igsh=YXBpaHhmbHkweHFs",
                },
                { ad: "Instagram", link: "https://instagram.com" },
            ],
        },
    };

    // profil nesnesi bu üstteki verilere göre otomatik türetilmeye devam ediyor
    let profil = $derived(diller[mevcutDil]);

    // Temanın durumunu hafızada tutan sihirli değişkenimiz (Varsayılan olarak koyu tema)
    let isDark = $state(true);

    // Temayı tersine çeviren küçük bir fonksiyon
    function temaDegistir() {
        isDark = !isDark;
    }

    // Modalı açıp kapatmak için reaktif durumumuz
    let isModalOpen = $state(false);

    function modalıKapat() {
        isModalOpen = false;
    }

    // Tarayıcı ilk açıldığında çalışacak bir kontrol (SvelteKit'in sunucu tarafında hata vermemesi için)
    import { onMount } from "svelte";
    let suAnkiLink = $state("https://github.com"); // Varsayılan değer

    onMount(() => {
        // Sayfa tarayıcıda yüklendiği an, tarayıcı adres satırındaki linki kapıyoruz
        suAnkiLink = window.location.href;
    });

    import { browser } from "$app/environment";

    // Global ziyaretçi sayısını tutacak reaktif değişkenimiz
    let globalZiyaretci = $state(0);

    // onMount yerine Svelte 5'in modern $effect yapısını kullanıyoruz (Import gerektirmez!)
    $effect(() => {
        if (browser) {
            // fetch işlemini asenkron yürütebilmek için içeride küçük bir fonksiyon tanımlıyoruz
            const sayaciGetir = async () => {
                try {
                    const response = await fetch(
                        "https://api.moe-counter.workers.dev/hit/jessica_randall_2026/visits",
                    );
                    const data = await response.json();
                    globalZiyaretci = data.value || 1;
                } catch (error) {
                    console.error("Sayaç yüklenirken bir hata oluştu:", error);
                    globalZiyaretci = 1;
                }
            };

            sayaciGetir();
        }
    });
</script>

<!-- Tüm Ekranı Kaplayan Ana Kutu -->
<div
    class="min-h-screen w-full w-screen flex flex-col justify-center items-center p-4 transition-colors duration-500 relative overflow-hidden {isDark
        ? 'bg-[#141414]'
        : 'bg-gray-200'}"
>
    <!-- ARKA PLAN RENK HÜZMELERİ (MESH GRADIENT) -->
    <!-- Koyu modda fıstık yeşili/yeşil tonları, açık modda ise tatlı indigo/indigo tonları parlayacak -->
    <div
        class="absolute top-1/4 left-1/4 w-72 h-72 rounded-full mix-blend-multiply filter blur-[80px] opacity-25 animate-pulse transition-colors duration-500 {isDark
            ? 'bg-green-500'
            : 'bg-indigo-400'}"
    ></div>

    <div
        class="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full mix-blend-multiply filter blur-[80px] opacity-25 animate-pulse transition-colors duration-500 {isDark
            ? 'bg-lime-400'
            : 'bg-purple-400'}"
    ></div>

    <!-- TEMA DEĞİŞTİRME BUTONU (Sağ Üst Köşe İçin) -->
    <div class="w-full max-w-[380px] flex justify-end gap-2 mb-4 z-10">
        <!-- DİL DEĞİŞTİRME BUTONU -->
        <button
            onclick={dilDegistir}
            class="px-3 py-2 rounded-full border text-xs font-bold uppercase tracking-wider transition-all duration-300 hover:scale-105 {isDark
                ? 'bg-[#1f1f1f] border-gray-700 text-white hover:border-[#c5f82a]'
                : 'bg-white border-gray-300 text-gray-700 hover:border-indigo-600 shadow-sm'}"
        >
            {mevcutDil === "tr" ? "EN" : "TR"}
        </button>

        <button
            onclick={temaDegistir}
            class="p-2.5 rounded-full border transition-all duration-300 hover:scale-110 {isDark
                ? 'bg-[#1f1f1f] border-gray-700 text-yellow-400'
                : 'bg-white border-gray-300 text-indigo-600 shadow-sm'}"
            aria-label="Tema Değiştir"
        >
            {#if isDark}
                <!-- Güneş İkonu -->
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m12.728 0l-.707-.707M6.343 6.343l-.707-.707m2.828 5.657a4 4 0 118 0 4 4 0 01-8 0z"
                    />
                </svg>
            {:else}
                <!-- Ay İkonu -->
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    class="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    stroke-width="2"
                >
                    <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                    />
                </svg>
            {/if}
        </button>
    </div>

    <!-- Sosyal Medya Kart Kutusu -->
    <div
        class="w-full max-w-[380px] rounded-xl p-6 md:p-8 flex flex-col items-center text-center transition-all duration-500 border-none fade-in-card z-10 {isDark
            ? 'bg-[#1f1f1f] text-white hover:shadow-[0_20px_60px_-15px_rgba(197,248,42,0.1)]'
            : 'bg-white text-gray-800 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 hover:shadow-[0_25px_50px_-12px_rgba(79,70,229,0.15)]'}"
        style="hover:-translate-y-2"
    >
        <!-- Profil Fotoğrafı -->
        <img
            src={profil.fotograf}
            alt={profil.isim}
            class="w-24 h-24 rounded-full mb-6 object-cover border-2 {isDark
                ? 'border-[#c5f82a]'
                : 'border-indigo-600'}"
        />

        <!-- İsim -->
        <h1
            class="text-2xl font-semibold mb-1 {isDark
                ? 'text-white'
                : 'text-gray-900'}"
        >
            {profil.isim}
        </h1>

        <!-- Lokasyon -->
        <h2
            class="text-sm font-bold mb-6 {isDark
                ? 'text-[#c5f82a]'
                : 'text-indigo-600'}"
        >
            {profil.lokasyon}
        </h2>

        <!-- Biyografi -->
        <p
            class="text-sm font-light mb-6 {isDark
                ? 'text-gray-300'
                : 'text-gray-600'}"
        >
            {profil.biyo}
        </p>

        <div class="w-full flex flex-col gap-4">
            {#each profil.sosyalMedya as buton}
                <a
                    href={buton.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    class="w-full block text-sm font-bold py-3 rounded-lg text-center transition-all duration-300 hover:scale-[1.02] {isDark
                        ? 'bg-[#333333] text-white hover:bg-[#c5f82a] hover:text-black'
                        : 'bg-gray-50 text-gray-700 hover:bg-indigo-600 hover:text-white shadow-sm'}"
                    >{buton.ad}</a
                >
            {/each}
        </div>

        <!-- Kart İçi Paylaş Butonu -->
        <button
            onclick={() => (isModalOpen = true)}
            class="mt-6 w-full flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider py-2.5 rounded-lg border transition-all duration-300 {isDark
                ? 'bg-[#262626] border-gray-700 text-gray-300 hover:bg-[#c5f82a] hover:text-black'
                : 'bg-gray-50 border-gray-300 text-gray-600 hover:bg-indigo-600 hover:text-white'}"
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                stroke-width="2"
            >
                <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z"
                />
            </svg>
            {profil.paylasButon}
        </button>

        <!-- Global Ziyaretçi Rozeti -->
        <div
            class="mt-5 flex items-center justify-center gap-2 text-[11px] font-medium tracking-wide"
        >
            <span class="relative flex h-2 w-2">
                <span
                    class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
                ></span>
                <span
                    class="relative inline-flex rounded-full h-2 w-2 bg-green-500"
                ></span>
            </span>

            <span class={isDark ? "text-gray-400" : "text-gray-500"}>
                {profil.sayacMetni}
                <strong class={isDark ? "text-white" : "text-gray-900"}
                    >{globalZiyaretci}</strong
                >
                {profil.sayacSonu}
            </span>
        </div>
    </div>

    <!-- MODAL KATMANI (Sadece isModalOpen true ise görünür) -->
    {#if isModalOpen}
        <!-- Arka Plan Karartısı ve Buzlu Cam Efekti -->
        <!-- svelte-ignore a11y_click_events_have_key_events -->
        <!-- svelte-ignore a11y_no_static_element_interactions -->
        <div
            onclick={modalıKapat}
            class="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex justify-center items-center p-4 transition-all duration-300"
        >
            <!-- Modal Kutusu (İçine tıklanınca kapanmasın diye onclick durdurucu ekledik) -->
            <div
                onclick={(e) => e.stopPropagation()}
                class="w-full max-w-[320px] rounded-2xl p-6 flex flex-col items-center text-center shadow-2xl transition-all duration-300 scale-in {isDark
                    ? 'bg-[#1f1f1f] text-white border border-gray-800'
                    : 'bg-white text-gray-800'}"
            >
                <h3 class="text-lg font-bold mb-2">QR Kod ile Paylaş</h3>
                <p class="text-xs text-gray-400 mb-6">
                    Mobil cihazınızdan taratarak hızlıca profile
                    ulaşabilirsiniz.
                </p>

                <!-- QR KOD GÖRSELİ (Ücretsiz dinamik bir API kullanarak kartın QR kodunu üretiyoruz) -->
                <div class="p-3 bg-white rounded-xl mb-6 shadow-inner">
                    <img
                        src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data={suAnkiLink}"
                        alt="QR Code"
                        class="w-36 h-36"
                    />
                </div>

                <!-- Kapatma Butonu -->
                <button
                    onclick={modalıKapat}
                    class="w-full py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 {isDark
                        ? 'bg-gray-800 text-white hover:bg-red-500'
                        : 'bg-gray-100 text-gray-700 hover:bg-red-500 hover:text-white'}"
                >
                    Kapat
                </button>
            </div>
        </div>
    {/if}
</div>

<style>
    /* 1. Inter Fontunu Google Fonts'tan Çekiyoruz */
    @import url("https://fonts.googleapis.com/css2?family=Inter:wght@300;400;600;700&display=swap");

    /* 2. Tüm sayfada Inter fontunu kullan */
    :global(body) {
        font-family: "Inter", sans-serif;
    }

    /* 3. Kartın Fade-In (Yavaşça Belirme) Animasyonu */
    @keyframes fadeIn {
        0% {
            opacity: 0;
            transform: translateY(20px) scale(0.98);
        }
        100% {
            opacity: 1;
            transform: translateY(0) scale(1);
        }
    }

    /* Bu animasyonu kartımıza uygulayalım */
    .fade-in-card {
        opacity: 0; /* Sayfa ilk açıldığında gizle */
        animation: fadeIn 0.8s ease-out 0.2s forwards; /* 0.2s gecikmeyle, 0.8s'de animasyonu oynat ve o halini koru */
    }

    @keyframes scaleIn {
        0% {
            transform: scale(0.9);
            opacity: 0;
        }
        100% {
            transform: scale(1);
            opacity: 1;
        }
    }
    .scale-in {
        animation: scaleIn 0.25s ease-out forwards;
    }
</style>
