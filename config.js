
// ============================================
// ⚙️ CONFIGURACIÓN DE LA PLANTILLA
// ============================================
// 
// 📝 INSTRUCCIONES:
// Este archivo controla TODO el contenido de tu sitio web de aniversario.
// Solo necesitas editar los textos, fechas y rutas de archivos aquí.
// NO necesitas tocar ningún otro archivo del proyecto.
//
// 💡 CONSEJOS:
// - Los textos entre comillas ("") pueden contener emojis
// - Las fechas deben estar en formato: "YYYY-MM-DD" (Año-Mes-Día)
// - Las rutas de archivos deben apuntar a la carpeta assets/
// - Puedes usar <br> para saltos de línea en los textos
// ============================================

const config = {
    // ============================================
    // 1️⃣ CONFIGURACIÓN GENERAL
    // ============================================
    // Este título aparecerá en la pestaña del navegador
    pageTitle: "Nuestro Aniversario ❤️",
    // Icono que aparece en la pestaña (puede ser .svg, .png, .ico)
    // Asegúrate de poner el archivo en la carpeta assets/
    favicon: "assets/favicon.svg",

    // ============================================
    // 2️⃣ MÚSICA DE FONDO
    // ============================================
    music: {
        // Ruta de tu canción favorita (debe estar en la carpeta assets/)
        // Formatos soportados: .mp3, .wav, .ogg
        path: "", // 🔇 Déjalo vacío si no tienes música aún

        // Volumen de la música (0.0 = silencio, 1.0 = máximo)
        volume: 0.3,

        // ¿Reproducir automáticamente? (true = sí, false = no)
        autoPlay: true
    },

    // ============================================
    // 3️⃣ PANTALLA DE CARGA
    // ============================================
    loading: {
        // Mensaje que aparece en la pantalla de inicio
        message: "Algo especial te espera...",

        // Texto del botón para comenzar
        buttonText: "Comenzar ✨",

        // Texto de ayuda que aparece arriba del botón
        clickHint: "Haz clic para comenzar"
    },

    // ============================================
    // 4️⃣ SECCIÓN HERO (PANTALLA PRINCIPAL)
    // ============================================
    hero: {
        // Título principal que aparece al inicio
        title: "Nuestra historia de amor...",

        // ⚠️ IMPORTANTE: Fecha de inicio de tu relación (YYYY-MM-DD)
        // El contador calculará automáticamente el tiempo transcurrido
        // Ejemplo: "2024-02-14" para el 14 de febrero de 2024
        startDate: "2025-08-23",

        // Texto que aparece después del contador
        finalText: "¡Y lo que nos falta mi corazón!",

        // Texto del indicador de scroll
        scrollText: "Desliza para continuar"
    },

    // ============================================
    // 5️⃣ LÍNEA DE TIEMPO (TU HISTORIA)
    // ============================================
    // Aquí cuentas tu historia en eventos cronológicos
    // Puedes agregar o eliminar eventos según necesites
    timeline: [
        // ========== EVENTO 1 ==========
        {
            // Título del evento (puedes usar emojis)
            title: "🌟 El primer encuentro",

            // Descripción del evento (puedes usar HTML como <br> para saltos de línea)
            content: `
            <p>"Nos conocimos de casualidad, un dia ya estaba yo dandote likes"</p>
            <p>"Te admiraba de lejos, viendo lo hermosa que sos y lejos de mi alcance"</p>
            <p>"Un dia paso no más y tas ahi empezo todo"</p>
            `,

            // Imágenes del evento (opcional)
            // Puedes agregar varias imágenes separadas por comas
            images: [
                "assets/Fan1.jpeg",
                "assets/Fan2.jpeg"
            ],

            // Videos del evento (opcional)
            // Descomenta la siguiente línea si quieres agregar videos
            // videos: ["assets/video1.mp4"],

            // Pie de foto o comentario adicional
            footer: "Mi fan número 1..."
        },

        // ========== EVENTO 2 ==========
        {
            title: "💬 La primera conversación",
            content: `
            <p>"Me acuerdo de esa foto en el baño de toni"</p>
            <p>"Primer dia de mis vacaciones, me dijiste que te invite"</p>
            <p>"a tomar todi con alfajor ajsdkajdj dios mio te amo"</p>
            `,
            images: ["assets/todi.jpeg"],
            footer: "Desde ese momento, no dejamos de hablar"
        },

        // ========== EVENTO 3 ==========
        {
            title: "❤️ La primera cita",
            content: `<br>La primera vez, fuimos a ver volley mientras yo realmente</br>
            <br>fui a verte a vos...</br>
            <br>Nunca estuve tan feliz ni enamorado una tarde</br>
            <br>Fue la mejor tarde noche de mi vida</br>
            <br>Y el dia que vi al amor de mi vida</br>
            `,
            images: ["assets/primerav.jpeg"],
            footer: "Nervios, risas y mariposas en el estómago"
        },

        // ========== EVENTO 4 ==========
        {
            title: "🎉 Oficialmente juntos",
            content: `
            <br>Que nervios, de la facultad a tu casa por primera vez</br>
            <br>Fui tan nervioso, emocionado y con miedo esa vez</br>
            <br>Todo el momento, ir a buscar nuestra merienda, preparar, ver Shrek</br>
            <br>Todo lo que implico el momento me hizo decir, si ella debe ser mi novia</br>
            <br>En ese momento hice la pregunta con todo el miedo del mundo</br>
            `,
            images: ["assets/chat1.jpeg", "assets/novios.jpeg"],

            // Campo "extra" para agregar más contenido al final del evento
            extra: `<br>Y desde entonces, cada día es una nueva aventura juntos.`
        },

        // 💡 CONSEJO: Puedes copiar y pegar este bloque para agregar más eventos:
        /*
        {
            title: "🎈 Título del evento",
            content: `Descripción del evento...`,
            images: ["assets/placeholder.svg"],
            footer: "Comentario adicional"
        },
        */
    ],

    // ============================================
    // 6️⃣ GALERÍA DE FOTOS
    // ============================================
    gallery: {
        // Título de la sección de galería
        title: "Nuestros momentos favoritos",

        // Lista de fotos para la galería
        // Agrega tantas como quieras, separadas por comas
        images: [
            "assets/fav1.jpeg",
            "assets/fav2.jpeg",
            "assets/fav3.jpeg",
            "assets/fav4.jpeg",
            "assets/fav5.jpeg",
            "assets/fav6.jpeg",
            "assets/fav7.jpeg",
            "assets/fav8.jpeg",
            "assets/fav9.jpeg",
            "assets/fav10.jpeg",
            "assets/fav11.jpeg",
            "assets/fav12.jpeg",
            "assets/fav13.jpeg",
            "assets/fav14.jpeg",
            "assets/fav15.jpeg",
            "assets/fav16.jpeg",
            "assets/fav17.jpeg",
            "assets/fav18.jpeg",
            "assets/fav19.jpeg",
            "assets/fav20.jpeg",
            "assets/fav21.jpeg",
            "assets/fav22.jpeg",
            "assets/fav23.jpeg",
            "assets/fav24.jpeg",
            "assets/fav25.jpeg",
            "assets/fav26.jpeg",
            "assets/fav27.jpeg",
            "assets/fav28.jpeg",
            "assets/fav29.jpeg",
            "assets/fav30.jpeg",
            "assets/fav31.jpeg",
            "assets/fav32.jpeg",
            "assets/fav33.jpeg",
            "assets/fav34.jpeg",
            "assets/fav35.jpeg",
            "assets/fav36.jpeg",
            "assets/fav37.jpeg",
            "assets/fav38.jpeg",
            "assets/fav39.jpeg",
            "assets/fav40.jpeg",
            "assets/fav41.jpeg",
            "assets/fav42.jpeg",
            "assets/fav44.jpeg",
            "assets/fav45.jpeg",
            "assets/fav46.jpeg",
            "assets/fav47.jpeg",
            "assets/fav48.jpeg",
            "assets/fav49.jpeg",
            "assets/fav50.jpeg",
            "assets/fav51.jpeg",
            "assets/fav52.jpeg",
            "assets/fav53.jpeg",
        ]
    },

    // ============================================
    // 7️⃣ MENSAJE FINAL
    // ============================================
    finalMessage: {
        // Mensaje de cierre (puedes usar <br> para saltos de línea)
        content: "Gracias por ser parte de mi vida ❤️<br>Te amo más cada día..."
    }
};

// ============================================
// ✅ ¡LISTO!
// ============================================
// Guarda este archivo y recarga tu navegador para ver los cambios.
// Recuerda colocar tus fotos, videos y música en la carpeta assets/
// ============================================
