# SISTEMA DE DISEÑO VISUAL Y UI/UX - TRADUCTOR LSV

> **Enfoque de este documento**: Especificación integral y código fuente exclusivo del **Diseño de Interfaz de Usuario (UI)** y la **Experiencia de Usuario (UX)** de la aplicación móvil nativa Android para la Lengua de Señas Venezolana (LSV).
> Este documento omite intencionalmente la lógica de negocio, bases de datos Room, modelos de inferencia o arquitectura interna de datos para centrarse de forma pura en:
> - **Estética Visual y Tokens de Diseño** (Paleta de color táctil, tipografía redondeada y proporciones espaciales).
> - **Sistema de Diseño Duolingo 3D** (Botones con profundidad mecánica, tarjetas con bordes contrastantes y animaciones de resorte).
> - **Identidad Gráfica y Mascota** ("Manchiseñas", ilustraciones vectoriales, estados emocionales y refuerzo positivo).
> - **Layouts y Pantallas en Jetpack Compose** (Estructura visual declarativa, jerarquía de vistas, microinteracciones y ergonomía móvil).

---

## 1. Fundamentos de Diseño y Filosofía Visual

### 1.1 Estilo Visual Duolingo (Táctil, Lúdico y Accesible)
La interfaz del Traductor LSV está concebida bajo las premisas de la **gamificación perceptiva**:
1. **Efecto 3D Táctil**: Cada botón y tarjeta posee un borde inferior acentuado (`borderBottom` o `shadow offset` de 3 a 5 dp) en una tonalidad más oscura que simula un pulsador físico real. Al interactuar (`isPressed`), el elemento se desplaza verticalmente hacia abajo simulando ser presionado mecánicamente.
2. **Esquinas Muy Redondeadas**: Radios de curvatura pronunciados (`RoundedCornerShape` de 16.dp, 20.dp y 24.dp) que eliminan la rigidez geométrica, transmitiendo amabilidad, seguridad y calidez.
3. **Cromática Vibrante y Significativa**: Colores vivos de alta saturación con roles semánticos definidos para facilitar el aprendizaje cognitivo sin necesidad de sobrecarga textual:
   - **Verde Éxito (`#58CC02`)**: Aciertos, avance de lecciones, confirmaciones de señas correctas.
   - **Azul Primario (`#1CB0F6`)**: Interacción principal, traducción en vivo, lecciones activas.
   - **Amarillo / Oro (`#FFC800` / `#F59E0B`)**: Racha de días consecutivos, experiencia (XP), modo contrarreloj.
   - **Rojo Energía (`#FF4B4B`)**: Vidas del usuario, errores pedagógicos, advertencias.
   - **Naranja Acento (`#FF9600`)**: Desafíos especiales, ejercicios de velocidad.
   - **Púrpura Mágico (`#CE82FF`)**: Minijuegos, logros especiales, eventos de aprendizaje.
   - **Superficies y Fondos (`#FFFFFF` / `#F7F7F7` / `#F1F5F9`)**: Espacios limpios y contrastantes que garantizan legibilidad en cualquier condición de iluminación.

### 1.2 Mascota Oficial: Manchiseñas
El avatar visual del proyecto es **"Manchiseñas"**, un perrito dálmata ilustrado con rasgos amigables y expresivos que acompaña al usuario:
- Celebra cada acierto dactilológico con animaciones de entusiasmo.
- Ofrece motivación en momentos de fallo sin generar frustración.
- Aparece integrado tanto en la pantalla de bienvenida (Splash/Onboarding) como en tarjetas de felicitación y banners motivacionales.

### 1.3 Mapa de Tokens de Color

| Token Semántico | Código Hex Frontal | Código Hex Sombra 3D | Uso Principal |
| :--- | :--- | :--- | :--- |
| `DuoGreen` / `DuoGreenDark` | `#58CC02` | `#46A302` | Botones de confirmación, aciertos, progreso completado |
| `DuoBlue` / `DuoBlueDark` | `#1CB0F6` | `#1899D6` | Botones de acción primaria, lecciones, enlaces interactivos |
| `DuoYellow` / `DuoYellowDark` | `#FFC800` | `#E5A500` | Contador de rachas, estrellas, puntos de experiencia (XP) |
| `DuoRed` / `DuoRedDark` | `#FF4B4B` | `#D93838` | Contador de vidas (corazones), alertas, feedback de error |
| `DuoOrange` / `DuoOrangeDark` | `#FF9600` | `#D97E00` | Minijuegos de velocidad, alertas de tiempo |
| `DuoPurple` / `DuoPurpleDark` | `#CE82FF` | `#A855F7` | Módulo de juegos, recompensas prémium |
| `DuoSurface` / `DuoBackground` | `#FFFFFF` | `#F7F7F7` | Tarjetas de contenido y fondo general de la app |
| `DuoBorder` | `#E5E5E5` | `#E2E8F0` | Líneas divisorias, bordes de botones inactivos |
| `DuoTextBlack` / `DuoTextGray`| `#4B4B4B` | `#777777` | Jerarquía tipográfica principal y secundaria |

---

## 2. Mapa Estructural de Componentes y Vistas

```text
Sistema de Diseño TraductorLSV
├── UI Theme
│   ├── Color.kt (Tokens de paleta Duolingo y sombras 3D)
│   ├── Type.kt (Tipografía redondeada, pesajes Black/Bold)
│   └── Theme.kt (Configuración de MaterialTheme claro/oscuro)
│
├── UI Components (Librería de Componentes Táctiles)
│   ├── DuoButton (Botones con profundidad mecánica y resorte al pulsar)
│   ├── DuoCard (Contenedores elevados con borde inferior de profundidad)
│   ├── DuoTopBar (Barra superior con navegación y contadores de racha/vidas)
│   ├── ModernFloatingNavBar (Barra de navegación inferior flotante con iconos vivos)
│   ├── DuoBottomNavigation (Barra de navegación fija estilo clásica)
│   ├── DuoDialog (Modales lúdicos de éxito/error con feedback)
│   └── DuoIllustration (Renderizado y gestión de expresiones de Manchiseñas)
│
└── UI Screens (Diseño de Pantallas de la App)
    ├── Splash & Onboarding (Presentación e inducción al usuario)
    ├── Home (Dashboard, carruseles de lecciones, feed gamificado)
    ├── Translator Screen (Cámara con visor flotante y predicción en vivo)
    ├── Trainer Screen (Tarjetas paso a paso con validación de la seña)
    ├── Dataset Recorder Screen (Grabador visual de posturas con contadores)
    ├── Games Hub (Galería de minijuegos con estética Duolingo)
    │   ├── Guess Game (Adivina la seña dactilológica)
    │   ├── Memory Game (Tarjetas de memoria con animaciones de giro)
    │   └── Speed Game (Desafío de agilidad contrarreloj)
    ├── Stats Screen (Gráficas de rendimiento y vitrina de medallas)
    └── Profile Screen (Panel del aprendiz, racha, nivel y ajustes)
```

---

## 3. Código Fuente del Diseño Visual

### 3.1 Sistema de Diseño, Tokens y Tema Global (Theme, Colors & Typography)
> Tokens de color, tipografía redondeada de alto impacto y configuración de estilos Material 3 personalizados.

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/theme/Color.kt`
```kotlin
package com.example.traductorlsv.ui.theme

import androidx.compose.ui.graphics.Color

// Nueva Identidad Visual (Neumorfismo / Flat 3D)
val DuoTurquoise        = Color(0xFF22D3F1)   // Turquesa exacto de la referencia (#22D3F1)
val DuoTurquoiseDark    = Color(0xFF06B6D4)   // Tono profundo para sombras 3D
val DuoTurquoiseLight   = Color(0xFF67E8F9)   // Reflejo suave / inicio del degradado
val DuoTurquoiseCardBg  = Color(0xFFE0F7FA)   // Fondo suave contenedor turquesa

// Colores de acento y complementarios
val DuoGreen            = Color(0xFF58CC02)   // Verde secundario
val DuoGreenDark        = Color(0xFF58A700)   // Sombra del verde
val DuoGreenLight       = Color(0xFF89E219)
val DuoBlue             = Color(0xFF1CB0F6)   // Azul secundario
val DuoBlueDark         = Color(0xFF1899D6)
val DuoRed              = Color(0xFFFF4B4B)   // Rojo para borrar / errores
val DuoRedDark          = Color(0xFFEA2B2B)
val DuoYellow           = Color(0xFFFBBF24)   // Amarillo / Ámbar de los botones pill (#FBBF24)
val DuoYellowDark       = Color(0xFFF59E0B)
val DuoOrange           = Color(0xFFF59E0B)   // Naranja acentos
val DuoPurple           = Color(0xFFCE82FF)
val DuoPurpleDark       = Color(0xFFA560E8)

// Tipografía y Superficies Modernas
val DuoTextBlack        = Color(0xFF0F172A)   // Texto principal legible (#0F172A)
val DuoTextGray         = Color(0xFF64748B)   // Texto secundario (#64748B)
val DuoTextLight        = Color(0xFF94A3B8)   // Texto terciario / inactivo (#94A3B8)
val DuoBorder           = Color(0xFFE2E8F0)   // Bordes suaves
val DuoBgLight          = Color(0xFFEDF2F7)   // Fondo general gris frío suave para contrastar tarjetas y nav blancos
val DuoSurface          = Color(0xFFFFFFFF)   // Superficie de tarjetas flotantes
val DuoShadow           = Color(0x1F000000)   // Sombra suave flotante
val DuoNavBgDark        = Color(0xFF0F172A)   // Fondo contrastante para la barra de navegación
val DuoNavBorderDark    = Color(0xFF334155)   // Borde sutil de la barra de navegación

// Auxiliary Duolingo Banners & Lip colors
val DuoCardBottom       = Color(0xFFE0E0E0)
val DuoGrayButton       = Color(0xFFE2E8F0)
val DuoGrayButtonDark   = Color(0xFF94A3B8)
val DuoGreenCardBg      = Color(0xFFD7FFB8)
val DuoRedCardBg        = Color(0xFFFFDFE0)
val DuoYellowCardBg     = Color(0xFFFEF3C7)
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/theme/Type.kt`
```kotlin
package com.example.traductorlsv.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Duolingo-styled Typography with bold, rounded-feeling text
val Typography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Black,
        fontSize = 28.sp,
        lineHeight = 34.sp,
        letterSpacing = 0.sp
    ),
    headlineMedium = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.ExtraBold,
        fontSize = 24.sp,
        lineHeight = 30.sp,
        letterSpacing = 0.sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Bold,
        fontSize = 20.sp,
        lineHeight = 26.sp,
        letterSpacing = 0.sp
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Bold,
        fontSize = 17.sp,
        lineHeight = 22.sp,
        letterSpacing = 0.15.sp
    ),
    bodyLarge = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 24.sp,
        letterSpacing = 0.5.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Medium,
        fontSize = 14.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.25.sp
    ),
    labelLarge = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Black,
        fontSize = 15.sp,
        lineHeight = 20.sp,
        letterSpacing = 0.5.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Bold,
        fontSize = 12.sp,
        lineHeight = 16.sp,
        letterSpacing = 0.5.sp
    )
)
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/theme/Theme.kt`
```kotlin
package com.example.traductorlsv.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val DuoColorScheme = lightColorScheme(
    primary = DuoTurquoise,
    onPrimary = DuoSurface,
    primaryContainer = DuoTurquoiseLight,
    onPrimaryContainer = DuoTextBlack,
    secondary = DuoBlue,
    onSecondary = DuoSurface,
    secondaryContainer = DuoBlueDark,
    tertiary = DuoYellow,
    onTertiary = DuoTextBlack,
    background = DuoBgLight,
    onBackground = DuoTextBlack,
    surface = DuoSurface,
    onSurface = DuoTextBlack,
    surfaceVariant = DuoBgLight,
    onSurfaceVariant = DuoTextGray,
    error = DuoRed,
    onError = DuoSurface,
    outline = DuoBorder
)

@Composable
fun TraductorLSVTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as? Activity)?.window
            if (window != null) {
                window.statusBarColor = DuoTurquoise.toArgb()
                WindowCompat.getInsetsController(window, view).isAppearanceLightStatusBars = true
            }
        }
    }

    MaterialTheme(
        colorScheme = DuoColorScheme,
        typography = Typography,
        content = content
    )
}
```

#### Archivo de Diseño: `app/src/main/res/values/colors.xml`
```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="purple_200">#FFBB86FC</color>
    <color name="purple_500">#FF6200EE</color>
    <color name="purple_700">#FF3700B3</color>
    <color name="teal_200">#FF03DAC5</color>
    <color name="teal_700">#FF018786</color>
    <color name="black">#FF000000</color>
    <color name="white">#FFFFFFFF</color>
</resources>
```

#### Archivo de Diseño: `app/src/main/res/values/themes.xml`
```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>

    <style name="Theme.TraductorLSV" parent="android:Theme.Material.Light.NoActionBar" />
</resources>
```

### 3.2 Biblioteca de Componentes UI Reutilizables (Duolingo Design Kit)
> Botones 3D con efecto de profundidad táctil, tarjetas elevadas, barras de navegación flotante, modales interactivos e ilustraciones vectoriales de Manchiseñas.

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/components/DuoComponents.kt`
```kotlin
package com.example.traductorlsv.ui.components

import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.traductorlsv.ui.theme.*

/**
 * Botón 3D táctil con relieve y animación de hundimiento al presionar,
 * característico del sistema de diseño de Duolingo.
 */
@Composable
fun DuoButton(
    text: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    backgroundColor: Color = DuoGreen,
    darkShadowColor: Color = DuoGreenDark,
    textColor: Color = DuoSurface,
    enabled: Boolean = true,
    height: Dp = 50.dp,
    cornerRadius: Dp = 16.dp,
    bottomDepth: Dp = 4.dp,
    leadingIcon: (@Composable () -> Unit)? = null
) {
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()

    val actualBg = if (enabled) backgroundColor else DuoGrayButton
    val actualDark = if (enabled) darkShadowColor else DuoGrayButtonDark
    val actualText = if (enabled) textColor else DuoTextLight

    // Animación de pulsación (el botón se hunde 3dp)
    val pressOffset by animateDpAsState(
        targetValue = if (isPressed && enabled) bottomDepth - 1.dp else 0.dp,
        animationSpec = tween(durationMillis = 80),
        label = "DuoButtonPress"
    )

    Box(
        modifier = modifier
            .height(height)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                enabled = enabled,
                onClick = onClick
            )
    ) {
        // Capa inferior: Sombra sólida 3D
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(height)
                .clip(RoundedCornerShape(cornerRadius))
                .background(actualDark)
        )

        // Capa superior: Frente del botón que se desplaza hacia abajo
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(height - bottomDepth)
                .offset(y = pressOffset)
                .clip(RoundedCornerShape(cornerRadius))
                .background(actualBg),
            contentAlignment = Alignment.Center
        ) {
            Row(
                verticalAlignment = Alignment.CenterVertically,
                horizontalArrangement = Arrangement.Center,
                modifier = Modifier.padding(horizontal = 16.dp)
            ) {
                if (leadingIcon != null) {
                    leadingIcon()
                    Spacer(Modifier.width(8.dp))
                }
                Text(
                    text = text.uppercase(),
                    color = actualText,
                    fontSize = 15.sp,
                    fontWeight = FontWeight.Black,
                    letterSpacing = 0.5.sp
                )
            }
        }
    }
}

/**
 * Tarjeta limpia con borde redondeado y base 3D estilo Duolingo.
 */
@Composable
fun DuoCard(
    modifier: Modifier = Modifier,
    backgroundColor: Color = DuoSurface,
    borderColor: Color = DuoBorder,
    cornerRadius: Dp = 20.dp,
    bottomDepth: Dp = 4.dp,
    content: @Composable ColumnScope.() -> Unit
) {
    Box(
        modifier = modifier
            .clip(RoundedCornerShape(cornerRadius))
            .background(DuoCardBottom)
    ) {
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .padding(bottom = bottomDepth)
                .clip(RoundedCornerShape(cornerRadius))
                .background(backgroundColor)
                .border(2.dp, borderColor, RoundedCornerShape(cornerRadius))
                .padding(14.dp)
        ) {
            Column(content = content)
        }
    }
}

/**
 * Chip de estadísticas redondeado con icono y texto en negrita.
 */
@Composable
fun DuoChip(
    text: String,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    iconTint: Color = DuoTextBlack,
    backgroundColor: Color = DuoSurface,
    borderColor: Color = DuoBorder,
    textColor: Color = DuoTextBlack
) {
    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center,
        modifier = modifier
            .clip(RoundedCornerShape(14.dp))
            .background(backgroundColor)
            .border(2.dp, borderColor, RoundedCornerShape(14.dp))
            .padding(horizontal = 10.dp, vertical = 6.dp)
    ) {
        if (icon != null) {
            Icon(
                imageVector = icon,
                contentDescription = null,
                tint = iconTint,
                modifier = Modifier.size(15.dp)
            )
            Spacer(Modifier.width(6.dp))
        }
        Text(
            text = text,
            color = textColor,
            fontSize = 13.sp,
            fontWeight = FontWeight.Black
        )
    }
}

/**
 * Switch segmentado estilo Duolingo para alternar modos.
 */
@Composable
fun DuoSegmentedToggle(
    isTrainingMode: Boolean,
    onModeChange: (Boolean) -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .clip(RoundedCornerShape(16.dp))
            .background(DuoBgLight)
            .border(2.dp, DuoBorder, RoundedCornerShape(16.dp))
            .padding(4.dp)
    ) {
        // Opción 1: Traducir
        Box(
            modifier = Modifier
                .weight(1f)
                .clip(RoundedCornerShape(12.dp))
                .background(if (!isTrainingMode) DuoBlue else Color.Transparent)
                .clickable { onModeChange(false) }
                .padding(vertical = 8.dp),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = "TRADUCIR",
                color = if (!isTrainingMode) DuoSurface else DuoTextGray,
                fontWeight = FontWeight.Black,
                fontSize = 13.sp
            )
        }

        Spacer(Modifier.width(4.dp))

        // Opción 2: Entrenar
        Box(
            modifier = Modifier
                .weight(1f)
                .clip(RoundedCornerShape(12.dp))
                .background(if (isTrainingMode) DuoGreen else Color.Transparent)
                .clickable { onModeChange(true) }
                .padding(vertical = 8.dp),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = "ENTRENAR",
                color = if (isTrainingMode) DuoSurface else DuoTextGray,
                fontWeight = FontWeight.Black,
                fontSize = 13.sp
            )
        }
    }
}

/**
 * Campo de texto estilo Duolingo con bordes suaves y tipografía contundente.
 */
@Composable
fun DuoTextField(
    value: String,
    onValueChange: (String) -> Unit,
    placeholder: String,
    modifier: Modifier = Modifier
) {
    Box(
        modifier = modifier
            .height(50.dp)
            .clip(RoundedCornerShape(14.dp))
            .background(DuoBgLight)
            .border(2.dp, DuoBorder, RoundedCornerShape(14.dp))
            .padding(horizontal = 14.dp),
        contentAlignment = Alignment.CenterStart
    ) {
        if (value.isEmpty()) {
            Text(
                text = placeholder,
                color = DuoTextLight,
                fontSize = 15.sp,
                fontWeight = FontWeight.Bold
            )
        }
        BasicTextField(
            value = value,
            onValueChange = onValueChange,
            singleLine = true,
            textStyle = TextStyle(
                color = DuoTextBlack,
                fontSize = 16.sp,
                fontWeight = FontWeight.Black
            ),
            cursorBrush = SolidColor(DuoBlue),
            modifier = Modifier.fillMaxWidth()
        )
    }
}

/**
 * Banner de alerta o estado animado con colores pasteles/vibrantes de Duolingo.
 */
@Composable
fun DuoBanner(
    message: String,
    isRecording: Boolean,
    modifier: Modifier = Modifier
) {
    val bgColor = when {
        isRecording -> DuoYellowCardBg
        message.contains("Borrados", ignoreCase = true) || message.contains("No hallado", ignoreCase = true) -> DuoRedCardBg
        else -> DuoGreenCardBg
    }

    val textColor = when {
        isRecording -> DuoYellowDark
        message.contains("Borrados", ignoreCase = true) || message.contains("No hallado", ignoreCase = true) -> DuoRedDark
        else -> DuoGreenDark
    }

    val borderColor = when {
        isRecording -> DuoYellow
        message.contains("Borrados", ignoreCase = true) || message.contains("No hallado", ignoreCase = true) -> DuoRed
        else -> DuoGreen
    }

    Row(
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center,
        modifier = modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(bgColor)
            .border(2.dp, borderColor, RoundedCornerShape(16.dp))
            .padding(horizontal = 14.dp, vertical = 10.dp)
    ) {
        val iconVector = when {
            isRecording -> Icons.Filled.Timer
            message.contains("Borrados", ignoreCase = true) -> Icons.Filled.Delete
            message.contains("Escribe", ignoreCase = true) -> Icons.Filled.Warning
            else -> Icons.Filled.CheckCircle
        }
        Icon(
            imageVector = iconVector,
            contentDescription = null,
            tint = textColor,
            modifier = Modifier.size(20.dp)
        )
        Spacer(Modifier.width(8.dp))
        Text(
            text = message,
            color = textColor,
            fontSize = 14.sp,
            fontWeight = FontWeight.Black,
            textAlign = TextAlign.Center
        )
    }
}

/**
 * Barra de progreso redondeada estilo Duolingo con track de fondo y barra animada.
 */
@Composable
fun DuoProgressBar(
    progress: Float,
    modifier: Modifier = Modifier,
    height: Dp = 14.dp,
    progressColor: Color = DuoGreen,
    trackColor: Color = DuoBorder,
    cornerRadius: Dp = 10.dp
) {
    val animatedProgress by animateFloatAsState(
        targetValue = progress.coerceIn(0f, 1f),
        animationSpec = tween(durationMillis = 500, easing = FastOutSlowInEasing),
        label = "DuoProgressBar"
    )

    Box(
        modifier = modifier
            .height(height)
            .clip(RoundedCornerShape(cornerRadius))
            .background(trackColor)
    ) {
        if (animatedProgress > 0f) {
            Box(
                modifier = Modifier
                    .fillMaxHeight()
                    .fillMaxWidth(animatedProgress)
                    .clip(RoundedCornerShape(cornerRadius))
                    .background(progressColor)
            ) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(height / 3)
                        .padding(horizontal = 2.dp, vertical = 1.dp)
                        .clip(RoundedCornerShape(cornerRadius))
                        .background(Color.White.copy(alpha = 0.35f))
                )
            }
        }
    }
}

```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/components/DuoTopBar.kt`
```kotlin
package com.example.traductorlsv.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.traductorlsv.ui.theme.DuoBorder
import com.example.traductorlsv.ui.theme.DuoSurface
import com.example.traductorlsv.ui.theme.DuoTextBlack

/**
 * Top bar estándar estilo Duolingo con botón de retroceso circular,
 * título en tipografía gruesa y slot de acciones a la derecha.
 */
@Composable
fun DuoTopBar(
    title: String,
    onNavigateBack: () -> Unit,
    modifier: Modifier = Modifier,
    backgroundColor: Color = DuoSurface,
    showBottomBorder: Boolean = true,
    actions: @Composable RowScope.() -> Unit = {}
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .statusBarsPadding()
            .then(
                if (showBottomBorder) {
                    Modifier.drawBehind {
                        drawLine(
                            color = DuoBorder,
                            start = Offset(0f, size.height),
                            end = Offset(size.width, size.height),
                            strokeWidth = 2.dp.toPx()
                        )
                    }
                } else Modifier
            )
            .background(backgroundColor)
            .height(56.dp)
            .padding(horizontal = 8.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        IconButton(
            onClick = onNavigateBack,
            modifier = Modifier
                .size(40.dp)
                .clip(CircleShape)
        ) {
            Icon(
                imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                contentDescription = "Volver",
                tint = DuoTextBlack,
                modifier = Modifier.size(24.dp)
            )
        }

        Spacer(modifier = Modifier.width(8.dp))

        Text(
            text = title,
            fontSize = 20.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            modifier = Modifier.weight(1f)
        )

        Row(
            verticalAlignment = Alignment.CenterVertically,
            content = actions
        )
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/components/ModernFloatingNavBar.kt`
```kotlin
package com.example.traductorlsv.ui.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Explore
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.outlined.Explore
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Notifications
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.*
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipPath
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import com.example.traductorlsv.navigation.Route
import com.example.traductorlsv.ui.theme.DuoTurquoise
import com.example.traductorlsv.ui.theme.DuoTurquoiseDark

/**
 * Construye el contorno superior curvo con cuna central para compartir la geometría exacta
 * entre el recorte de la barra, su sombra superior y su borde.
 */
private fun buildCradleTopContourPath(
    size: Size,
    cradleRadiusPx: Float,
    cornerRadiusPx: Float
): Path {
    val cx = size.width / 2f
    val cradleDepth = cradleRadiusPx * 0.92f
    val cradleSpread = cradleRadiusPx * 1.4f

    return Path().apply {
        moveTo(0f, cornerRadiusPx)
        quadraticTo(0f, 0f, cornerRadiusPx, 0f)
        lineTo(cx - cradleSpread, 0f)

        cubicTo(
            cx - cradleRadiusPx * 0.72f, 0f,
            cx - cradleRadiusPx * 0.72f, cradleDepth,
            cx, cradleDepth
        )
        cubicTo(
            cx + cradleRadiusPx * 0.72f, cradleDepth,
            cx + cradleRadiusPx * 0.72f, 0f,
            cx + cradleSpread, 0f
        )

        lineTo(size.width - cornerRadiusPx, 0f)
        quadraticTo(size.width, 0f, size.width, cornerRadiusPx)
    }
}

private fun buildCradleFullPath(
    size: Size,
    cradleRadiusPx: Float,
    cornerRadiusPx: Float
): Path {
    return buildCradleTopContourPath(size, cradleRadiusPx, cornerRadiusPx).apply {
        lineTo(size.width, size.height)
        lineTo(0f, size.height)
        close()
    }
}

/**
 * Forma con cuna circular curva en el centro superior (Cradle Shape),
 * permitiendo que el botón circular FAB descanse armoniosamente sobre la barra blanca.
 */
class BottomNavCradleShape(
    private val cradleRadius: Dp = 38.dp,
    private val cornerRadius: Dp = 28.dp
) : Shape {
    override fun createOutline(
        size: Size,
        layoutDirection: LayoutDirection,
        density: Density
    ): Outline {
        val cradleR = with(density) { cradleRadius.toPx() }
        val cornerR = with(density) { cornerRadius.toPx() }
        return Outline.Generic(buildCradleFullPath(size, cradleR, cornerR))
    }
}

/**
 * Barra de navegación inferior idéntica a la imagen de referencia:
 * - Fondo blanco puro (#FFFFFF) que contrasta con el fondo gris frío (#EDF2F7) mediante
 *   una sombra difusa proyectada hacia arriba y un borde superior sutil (#CBD5E1).
 * - Iconos ampliados a 30dp para fácil pulsación y alta legibilidad:
 *   Activo en turquesa (#22D3F1) e inactivos en gris pizarra (#94A3B8).
 * - Botón central circular turquesa (#22D3F1) de 62dp con halo celeste suave (#99EEFD)
 *   y símbolo gestual oscuro (#0F172A).
 */
@Composable
fun ModernFloatingNavBar(
    currentRoute: String?,
    onNavigate: (String) -> Unit,
    modifier: Modifier = Modifier,
    backgroundColor: Color = Color.White,
    activeColor: Color = DuoTurquoise,
    inactiveColor: Color = Color(0xFF94A3B8)
) {
    val cradleRadius = 38.dp
    val cornerRadius = 28.dp
    val cradleShape = remember { BottomNavCradleShape(cradleRadius = cradleRadius, cornerRadius = cornerRadius) }

    Box(
        modifier = modifier.fillMaxWidth(),
        contentAlignment = Alignment.BottomCenter
    ) {
        // 1. Barra blanca con sombra proyectada hacia arriba y borde superior sutil
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .drawBehind {
                    val cradleR = cradleRadius.toPx()
                    val cornerR = cornerRadius.toPx()
                    val topContour = buildCradleTopContourPath(size, cradleR, cornerR)
                    val fullPath = buildCradleFullPath(size, cradleR, cornerR)

                    // Sombra suave proyectada hacia afuera/arriba sin ensuciar el blanco interior
                    clipPath(fullPath, clipOp = ClipOp.Difference) {
                        val shadowColor = Color(0xFF0F172A)
                        val layers = listOf(
                            18.dp to 0.025f,
                            12.dp to 0.04f,
                            6.dp to 0.055f,
                            2.5.dp to 0.07f
                        )
                        layers.forEach { (strokeWidth, alpha) ->
                            drawPath(
                                path = topContour,
                                color = shadowColor.copy(alpha = alpha),
                                style = Stroke(width = strokeWidth.toPx(), cap = StrokeCap.Round)
                            )
                        }
                    }

                    // Relleno blanco puro de la barra
                    drawPath(path = fullPath, color = backgroundColor)

                    // Borde fino superior para definición nítida sobre fondos claros
                    drawPath(
                        path = topContour,
                        color = Color(0xFFCBD5E1).copy(alpha = 0.7f),
                        style = Stroke(width = 1.dp.toPx(), cap = StrokeCap.Round)
                    )
                }
                .clip(cradleShape)
                .navigationBarsPadding(),
            contentAlignment = Alignment.Center
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .height(68.dp)
                    .padding(horizontal = 20.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                // 1. Home (Inicio) - Icono ampliado a 30dp
                NavBarIconItem(
                    selected = currentRoute == Route.Home.route,
                    iconOutlined = Icons.Outlined.Home,
                    iconFilled = Icons.Filled.Home,
                    contentDescription = "Inicio",
                    activeColor = activeColor,
                    inactiveColor = inactiveColor,
                    onClick = { onNavigate(Route.Home.route) }
                )

                // 2. Explorar / Brújula (Juegos) - Icono ampliado a 30dp
                NavBarIconItem(
                    selected = currentRoute == Route.Games.route,
                    iconOutlined = Icons.Outlined.Explore,
                    iconFilled = Icons.Filled.Explore,
                    contentDescription = "Explorar Juegos",
                    activeColor = activeColor,
                    inactiveColor = inactiveColor,
                    onClick = { onNavigate(Route.Games.route) }
                )

                // 3. Espacio reservado para la cuna del botón central
                Spacer(modifier = Modifier.size(62.dp))

                // 4. Campana (Estadísticas / Avisos) - Icono ampliado a 30dp
                NavBarIconItem(
                    selected = currentRoute == Route.Stats.route,
                    iconOutlined = Icons.Outlined.Notifications,
                    iconFilled = Icons.Filled.Notifications,
                    contentDescription = "Estadísticas y Notificaciones",
                    activeColor = activeColor,
                    inactiveColor = inactiveColor,
                    onClick = { onNavigate(Route.Stats.route) }
                )

                // 5. Usuario (Perfil) - Icono ampliado a 30dp
                NavBarIconItem(
                    selected = currentRoute == Route.Profile.route,
                    iconOutlined = Icons.Outlined.Person,
                    iconFilled = Icons.Filled.Person,
                    contentDescription = "Perfil",
                    activeColor = activeColor,
                    inactiveColor = inactiveColor,
                    onClick = { onNavigate(Route.Profile.route) }
                )
            }
        }

        // 2. Botón Central Elevado (Turquesa #22D3F1 con halo celeste suave #99EEFD)
        Box(
            modifier = Modifier
                .align(Alignment.TopCenter)
                .offset(y = (-22).dp)
                .size(64.dp)
                .shadow(
                    elevation = 10.dp,
                    shape = CircleShape,
                    ambientColor = DuoTurquoise.copy(alpha = 0.55f),
                    spotColor = DuoTurquoiseDark
                )
                .clip(CircleShape)
                .background(Color(0xFF99EEFD)) // Halo celeste claro exterior de la imagen
                .padding(4.dp)
                .clip(CircleShape)
                .background(DuoTurquoise)
                .clickable(
                    interactionSource = remember { MutableInteractionSource() },
                    indication = null,
                    onClick = { onNavigate(Route.Translator.route) }
                ),
            contentAlignment = Alignment.Center
        ) {
            GestureWaveSymbol(
                color = Color(0xFF0F172A),
                modifier = Modifier.size(28.dp)
            )
        }
    }
}

/**
 * Trazo gestual fluido presente en el botón central de la referencia.
 */
@Composable
private fun GestureWaveSymbol(
    color: Color,
    modifier: Modifier = Modifier
) {
    Canvas(modifier = modifier) {
        val stroke = 2.8.dp.toPx()
        val path = Path().apply {
            moveTo(size.width * 0.52f, size.height * 0.20f)
            cubicTo(
                size.width * 0.24f, size.height * 0.35f,
                size.width * 0.76f, size.height * 0.52f,
                size.width * 0.38f, size.height * 0.66f
            )
            cubicTo(
                size.width * 0.20f, size.height * 0.77f,
                size.width * 0.66f, size.height * 0.86f,
                size.width * 0.48f, size.height * 0.90f
            )
        }
        drawPath(
            path = path,
            color = color,
            style = Stroke(width = stroke, cap = StrokeCap.Round, join = StrokeJoin.Round)
        )
    }
}

@Composable
private fun NavBarIconItem(
    selected: Boolean,
    iconOutlined: ImageVector,
    iconFilled: ImageVector,
    contentDescription: String,
    activeColor: Color,
    inactiveColor: Color,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val tintColor by animateColorAsState(
        targetValue = if (selected) activeColor else inactiveColor,
        animationSpec = tween(durationMillis = 200),
        label = "navIconTint"
    )

    Box(
        modifier = modifier
            .size(50.dp)
            .clip(CircleShape)
            .clickable(
                interactionSource = remember { MutableInteractionSource() },
                indication = null,
                onClick = onClick
            ),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            imageVector = if (selected) iconFilled else iconOutlined,
            contentDescription = contentDescription,
            tint = tintColor,
            modifier = Modifier.size(30.dp)
        )
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/components/DuoBottomNavigation.kt`
```kotlin
package com.example.traductorlsv.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.traductorlsv.navigation.BottomNavItem
import com.example.traductorlsv.ui.theme.*

@Composable
fun DuoBottomNavigation(
    currentRoute: String?,
    onNavigate: (String) -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .drawBehind {
                drawLine(
                    color = DuoBorder,
                    start = Offset(0f, 0f),
                    end = Offset(size.width, 0f),
                    strokeWidth = 2.dp.toPx()
                )
            }
            .background(DuoSurface)
            .navigationBarsPadding()
            .height(64.dp),
        horizontalArrangement = Arrangement.SpaceAround,
        verticalAlignment = Alignment.CenterVertically
    ) {
        BottomNavItem.all.forEach { item ->
            val isSelected = currentRoute == item.route
            val itemColor = if (isSelected) DuoTurquoise else DuoTextLight

            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center,
                modifier = Modifier
                    .weight(1f)
                    .fillMaxHeight()
                    .clickable(
                        interactionSource = remember { MutableInteractionSource() },
                        indication = null,
                        onClick = {
                            if (!isSelected) {
                                onNavigate(item.route)
                            }
                        }
                    )
                    .padding(vertical = 4.dp)
            ) {
                Icon(
                    imageVector = if (isSelected) item.iconFilled else item.icon,
                    contentDescription = item.label,
                    tint = itemColor,
                    modifier = Modifier.size(26.dp)
                )

                Spacer(modifier = Modifier.height(4.dp))

                Text(
                    text = item.label,
                    color = itemColor,
                    fontSize = 11.sp,
                    fontWeight = if (isSelected) FontWeight.Black else FontWeight.Bold
                )
            }
        }
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/components/ModernCard.kt`
```kotlin
package com.example.traductorlsv.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.traductorlsv.ui.theme.DuoBorder
import com.example.traductorlsv.ui.theme.DuoSurface

/**
 * Tarjeta moderna con bordes redondeados (24dp) y sombra flotante suave,
 * alineada con la estética Neumorfismo / Flat 3D del rediseño.
 */
@Composable
fun ModernCard(
    modifier: Modifier = Modifier,
    shape: Shape = RoundedCornerShape(24.dp),
    backgroundColor: Color = DuoSurface,
    borderColor: Color = DuoBorder.copy(alpha = 0.6f),
    borderWidth: Dp = 1.dp,
    elevation: Dp = 8.dp,
    shadowColor: Color = Color(0x1A09E1FB),
    onClick: (() -> Unit)? = null,
    content: @Composable () -> Unit
) {
    val clickModifier = if (onClick != null) {
        Modifier.clickable(
            interactionSource = remember { MutableInteractionSource() },
            indication = null,
            onClick = onClick
        )
    } else Modifier

    Box(
        modifier = modifier
            .shadow(
                elevation = elevation,
                shape = shape,
                clip = false,
                ambientColor = shadowColor,
                spotColor = Color(0x24000000)
            )
            .clip(shape)
            .background(backgroundColor)
            .border(borderWidth, borderColor, shape)
            .then(clickModifier)
    ) {
        content()
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/components/DuoDialog.kt`
```kotlin
package com.example.traductorlsv.ui.components

import androidx.compose.foundation.layout.*
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import com.example.traductorlsv.ui.theme.*

/**
 * Diálogo modal estilo Duolingo con base 3D táctil, icono ilustrativo,
 * título con peso visual y botones de confirmación y cancelación.
 */
@Composable
fun DuoDialog(
    title: String,
    message: String,
    confirmText: String,
    onConfirm: () -> Unit,
    dismissText: String = "CANCELAR",
    onDismiss: () -> Unit,
    icon: ImageVector? = null,
    iconColor: Color = DuoRed,
    confirmButtonColor: Color = DuoRed,
    confirmButtonDarkColor: Color = DuoRedDark,
    modifier: Modifier = Modifier
) {
    Dialog(onDismissRequest = onDismiss) {
        DuoCard(
            modifier = modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp),
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 24.dp,
            bottomDepth = 6.dp
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(8.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                if (icon != null) {
                    DuoIllustration(
                        icon = icon,
                        color = iconColor,
                        size = 72.dp,
                        iconSizeRatio = 0.55f
                    )
                    Spacer(modifier = Modifier.height(16.dp))
                }

                Text(
                    text = title,
                    fontSize = 20.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextBlack,
                    textAlign = TextAlign.Center
                )

                Spacer(modifier = Modifier.height(8.dp))

                Text(
                    text = message,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Medium,
                    color = DuoTextGray,
                    textAlign = TextAlign.Center,
                    lineHeight = 20.sp
                )

                Spacer(modifier = Modifier.height(24.dp))

                Column(
                    modifier = Modifier.fillMaxWidth(),
                    verticalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    DuoButton(
                        text = confirmText,
                        onClick = onConfirm,
                        backgroundColor = confirmButtonColor,
                        darkShadowColor = confirmButtonDarkColor,
                        modifier = Modifier.fillMaxWidth()
                    )

                    DuoButton(
                        text = dismissText,
                        onClick = onDismiss,
                        backgroundColor = DuoSurface,
                        darkShadowColor = DuoBorder,
                        textColor = DuoTextGray,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }
        }
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/components/DuoIllustration.kt`
```kotlin
package com.example.traductorlsv.ui.components

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.example.traductorlsv.ui.theme.DuoGreen

/**
 * Componente visual reutilizable estilo Duolingo que combina un contenedor circular
 * tonal con borde suave e icono vectorial centralizado.
 */
@Composable
fun DuoIllustration(
    icon: ImageVector,
    modifier: Modifier = Modifier,
    color: Color = DuoGreen,
    size: Dp = 96.dp,
    iconSizeRatio: Float = 0.5f,
    contentDescription: String? = null
) {
    val iconSize = size * iconSizeRatio

    Box(
        modifier = modifier
            .size(size)
            .clip(CircleShape)
            .background(color.copy(alpha = 0.15f))
            .border(2.dp, color.copy(alpha = 0.35f), CircleShape),
        contentAlignment = Alignment.Center
    ) {
        Icon(
            imageVector = icon,
            contentDescription = contentDescription,
            tint = color,
            modifier = Modifier.size(iconSize)
        )
    }
}
```

### 3.3 Pantallas de Bienvenida y Entrada (Splash & Onboarding)
> Diseño de la pantalla de carga con animación de marca y flujo de inducción interactiva para nuevos usuarios.

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/splash/SplashScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.splash

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.SignLanguage
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import com.example.traductorlsv.ui.components.DuoIllustration
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.ui.theme.DuoGreen
import com.example.traductorlsv.ui.theme.DuoGreenDark
import com.example.traductorlsv.ui.theme.DuoSurface
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

@Composable
fun SplashScreen(
    onNavigate: (String) -> Unit,
    modifier: Modifier = Modifier,
    viewModel: SplashViewModel = viewModel()
) {
    val scale = remember { Animatable(0.6f) }
    val alpha = remember { Animatable(0f) }

    LaunchedEffect(Unit) {
        launch {
            scale.animateTo(
                targetValue = 1f,
                animationSpec = spring(
                    dampingRatio = Spring.DampingRatioMediumBouncy,
                    stiffness = Spring.StiffnessLow
                )
            )
        }
        launch {
            alpha.animateTo(
                targetValue = 1f,
                animationSpec = tween(durationMillis = 500, easing = FastOutSlowInEasing)
            )
        }
        viewModel.navigationEvent.collectLatest { event ->
            when (event) {
                is SplashNavigationEvent.NavigateTo -> onNavigate(event.route)
            }
        }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(DuoGreen),
        contentAlignment = Alignment.Center
    ) {
        Column(
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.Center,
            modifier = Modifier
                .padding(32.dp)
                .scale(scale.value)
        ) {
            // Icono central vectorial profesional estilo Duolingo
            DuoIllustration(
                icon = Icons.Filled.SignLanguage,
                color = DuoGreen,
                size = 120.dp,
                iconSizeRatio = 0.55f,
                modifier = Modifier
                    .shadow(elevation = 8.dp, shape = CircleShape)
                    .background(DuoSurface, CircleShape)
            )

            Spacer(modifier = Modifier.height(24.dp))

            Text(
                text = "TraductorLSV",
                fontSize = 32.sp,
                fontWeight = FontWeight.Black,
                color = DuoSurface,
                letterSpacing = 0.5.sp
            )

            Spacer(modifier = Modifier.height(8.dp))

            Text(
                text = "Lengua de Señas Venezolana",
                fontSize = 16.sp,
                fontWeight = FontWeight.Bold,
                color = DuoSurface.copy(alpha = 0.9f),
                textAlign = TextAlign.Center
            )
        }

        // Indicador inferior
        Text(
            text = "Aprende y Traduce",
            fontSize = 14.sp,
            fontWeight = FontWeight.Bold,
            color = DuoGreenDark,
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .padding(bottom = 48.dp)
        )
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/onboarding/OnboardingScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.onboarding

import android.Manifest
import android.content.pm.PackageManager
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.ui.components.DuoButton
import com.example.traductorlsv.ui.components.DuoCard
import com.example.traductorlsv.ui.theme.*
import kotlinx.coroutines.flow.collectLatest
import kotlinx.coroutines.launch

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.SignLanguage
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.WavingHand
import androidx.compose.ui.graphics.vector.ImageVector
import com.example.traductorlsv.ui.components.DuoIllustration

data class OnboardingPageData(
    val icon: ImageVector,
    val title: String,
    val description: String,
    val highlightColor: Color,
    val shadowColor: Color
)

@Composable
fun OnboardingScreen(
    onFinished: () -> Unit,
    modifier: Modifier = Modifier,
    viewModel: OnboardingViewModel = viewModel()
) {
    val context = LocalContext.current
    val coroutineScope = rememberCoroutineScope()

    var hasCameraPermission by remember {
        mutableStateOf(
            ContextCompat.checkSelfPermission(
                context,
                Manifest.permission.CAMERA
            ) == PackageManager.PERMISSION_GRANTED
        )
    }

    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            hasCameraPermission = granted
            viewModel.completeOnboarding()
        }
    )

    LaunchedEffect(Unit) {
        viewModel.events.collectLatest { event ->
            when (event) {
                is OnboardingEvent.NavigateToHome -> onFinished()
            }
        }
    }

    val pages = remember {
        listOf(
            OnboardingPageData(
                icon = Icons.Filled.WavingHand,
                title = "¡Bienvenido a TraductorLSV!",
                description = "La plataforma interactiva para aprender y traducir la Lengua de Señas Venezolana con inteligencia artificial.",
                highlightColor = DuoGreen,
                shadowColor = DuoGreenDark
            ),
            OnboardingPageData(
                icon = Icons.Filled.SignLanguage,
                title = "Aprende el Abecedario",
                description = "Reconoce señas estáticas y dinámicas en tiempo real con algoritmos de visión computacional y retroalimentación instantánea.",
                highlightColor = DuoBlue,
                shadowColor = DuoBlueDark
            ),
            OnboardingPageData(
                icon = Icons.Filled.Star,
                title = "Juega y Gana Estrellas",
                description = "Diviértete con desafíos rápidos, pon a prueba tu memoria visual y supera tus marcas diarias.",
                highlightColor = DuoYellow,
                shadowColor = DuoYellowDark
            ),
            OnboardingPageData(
                icon = Icons.Filled.PhotoCamera,
                title = "Permite la Cámara",
                description = "Para detectar las posturas y movimientos de tus manos con MediaPipe, necesitamos acceso seguro a tu cámara.",
                highlightColor = DuoPurple,
                shadowColor = DuoPurpleDark
            )
        )
    }

    val pagerState = rememberPagerState(pageCount = { pages.size })
    val isLastPage = pagerState.currentPage == pages.size - 1

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
            .statusBarsPadding()
            .navigationBarsPadding()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        // Barra superior con botón Saltar
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Indicadores de páginas (Dots)
            Row(
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                repeat(pages.size) { index ->
                    val isSelected = pagerState.currentPage == index
                    Box(
                        modifier = Modifier
                            .height(8.dp)
                            .width(if (isSelected) 24.dp else 8.dp)
                            .clip(CircleShape)
                            .background(if (isSelected) DuoGreen else DuoBorder)
                    )
                }
            }

            // Botón Saltar (visible hasta la penúltima página)
            AnimatedVisibility(
                visible = !isLastPage,
                enter = fadeIn(),
                exit = fadeOut()
            ) {
                Text(
                    text = "SALTAR",
                    fontSize = 14.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextGray,
                    modifier = Modifier
                        .clip(RoundedCornerShape(8.dp))
                        .clickable { viewModel.completeOnboarding() }
                        .padding(horizontal = 12.dp, vertical = 6.dp)
                )
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Contenido deslizable del Pager
        HorizontalPager(
            state = pagerState,
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
        ) { pageIndex ->
            val page = pages[pageIndex]
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(horizontal = 8.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.Center
            ) {
                // Ilustración vectorial profesional estilo Duolingo
                DuoIllustration(
                    icon = page.icon,
                    color = page.highlightColor,
                    size = 140.dp,
                    iconSizeRatio = 0.52f
                )

                Spacer(modifier = Modifier.height(36.dp))

                Text(
                    text = page.title,
                    fontSize = 26.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextBlack,
                    textAlign = TextAlign.Center,
                    lineHeight = 32.sp
                )

                Spacer(modifier = Modifier.height(16.dp))

                Text(
                    text = page.description,
                    fontSize = 16.sp,
                    fontWeight = FontWeight.Medium,
                    color = DuoTextGray,
                    textAlign = TextAlign.Center,
                    lineHeight = 22.sp
                )
            }
        }

        Spacer(modifier = Modifier.height(24.dp))

        // Botones inferiores de acción
        if (isLastPage) {
            DuoButton(
                text = if (hasCameraPermission) "¡EMPEZAR AHORA!" else "HABILITAR CÁMARA Y COMENZAR",
                onClick = {
                    if (hasCameraPermission) {
                        viewModel.completeOnboarding()
                    } else {
                        permissionLauncher.launch(Manifest.permission.CAMERA)
                    }
                },
                backgroundColor = DuoGreen,
                darkShadowColor = DuoGreenDark,
                modifier = Modifier.fillMaxWidth()
            )

            if (!hasCameraPermission) {
                Spacer(modifier = Modifier.height(12.dp))
                DuoButton(
                    text = "CONTINUAR POR AHORA",
                    onClick = { viewModel.completeOnboarding() },
                    backgroundColor = DuoSurface,
                    darkShadowColor = DuoBorder,
                    textColor = DuoTextGray,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        } else {
            DuoButton(
                text = "CONTINUAR",
                onClick = {
                    coroutineScope.launch {
                        pagerState.animateScrollToPage(pagerState.currentPage + 1)
                    }
                },
                backgroundColor = DuoGreen,
                darkShadowColor = DuoGreenDark,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}
```

### 3.4 Pantalla Principal y Dashboard de Aprendizaje (Home)
> Estructura del feed principal: ruta de aprendizaje gamificada, racha diaria, estadísticas de cabecera y tarjetas de acceso rápido.

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/home/HomeScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.home

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowForwardIos
import androidx.compose.material.icons.filled.LocalFireDepartment
import androidx.compose.material.icons.outlined.Notifications
import androidx.compose.material.icons.rounded.EmojiEvents
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.R
import com.example.traductorlsv.ui.components.DuoCard
import com.example.traductorlsv.ui.theme.DuoBorder
import com.example.traductorlsv.ui.theme.DuoSurface

/**
 * Pantalla Principal (HomeScreen):
 * - Fondo con degradado vertical turquesa (#22D3F1) que degrada a gris frío suave (#EDF2F7)
 * - Barra superior con pill de días de racha a la izquierda, título "Pasmulio" y campana
 * - Carrusel horizontal (HorizontalPager) con tarjeta turquesa y tarjeta amarilla asomada a la derecha
 * - Sección "Gamificación" unificada dentro de una sola tarjeta blanca contenedora
 */
@Composable
fun HomeScreen(
    onNavigateToTranslator: () -> Unit,
    onNavigateToTrainer: () -> Unit,
    onNavigateToGames: () -> Unit,
    onNavigateToStats: () -> Unit = {},
    modifier: Modifier = Modifier,
    viewModel: HomeViewModel = viewModel()
) {
    val uiState by viewModel.uiState.collectAsState()
    val scrollState = rememberScrollState()
    val pagerState = rememberPagerState(pageCount = { 2 })

    // Degradado vertical exacto: inicia en turquesa #22D3F1 y degrada a gris frío suave (#EDF2F7)
    val backgroundGradient = Brush.verticalGradient(
        0.0f to Color(0xFF22D3F1),
        0.26f to Color(0xFF67E8F9).copy(alpha = 0.55f),
        0.48f to Color(0xFFEDF2F7),
        1.0f to Color(0xFFEDF2F7)
    )

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(backgroundGradient)
    ) {
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(scrollState)
                .statusBarsPadding()
                .padding(bottom = 115.dp) // Margen para la barra inferior
        ) {
            // 1. BARRA SUPERIOR (Días de racha a la izquierda, Campana a la derecha)
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp, vertical = 14.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                // Pill de Días de Racha (esquina superior izquierda)
                Row(
                    modifier = Modifier
                        .shadow(elevation = 4.dp, shape = CircleShape)
                        .clip(CircleShape)
                        .background(Color.White)
                        .clickable { onNavigateToStats() }
                        .padding(horizontal = 12.dp, vertical = 7.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp)
                ) {
                    Icon(
                        imageVector = Icons.Filled.LocalFireDepartment,
                        contentDescription = "Días de racha",
                        tint = Color(0xFFF59E0B),
                        modifier = Modifier.size(18.dp)
                    )
                    Text(
                        text = if (uiState.streakDays == 1) "1 día" else "${uiState.streakDays} días",
                        fontSize = 13.sp,
                        fontWeight = FontWeight.Black,
                        color = Color(0xFF0F172A)
                    )
                }

                // Campana de Notificaciones
                Box(
                    modifier = Modifier
                        .size(40.dp)
                        .clip(CircleShape)
                        .clickable { onNavigateToStats() },
                    contentAlignment = Alignment.Center
                ) {
                    Icon(
                        imageVector = Icons.Outlined.Notifications,
                        contentDescription = "Notificaciones",
                        tint = Color(0xFF0F172A),
                        modifier = Modifier.size(24.dp)
                    )
                }
            }

            Spacer(modifier = Modifier.height(6.dp))

            // 2. CARRUSEL HERO DESLIZABLE
            // Con padding simétrico (20.dp) y pageSpacing (8.dp), la tarjeta turquesa queda
            // 100% centrada (alineada con Gamificación) y 12.dp de la amarilla se asoman a la derecha.
            HorizontalPager(
                state = pagerState,
                contentPadding = PaddingValues(horizontal = 20.dp),
                pageSpacing = 8.dp,
                modifier = Modifier.fillMaxWidth()
            ) { page ->
                if (page == 0) {
                    // Tarjeta 1: Turquesa (sin height fijo restrictivo para que el botón nunca se corte)
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .defaultMinSize(minHeight = 166.dp)
                            .shadow(
                                elevation = 8.dp,
                                shape = RoundedCornerShape(24.dp),
                                ambientColor = Color(0x3022D3F1),
                                spotColor = Color(0x20000000)
                            )
                            .clip(RoundedCornerShape(24.dp))
                            .background(
                                Brush.horizontalGradient(
                                    listOf(Color(0xFF22D3F1), Color(0xFF06B6D4))
                                )
                            )
                            .padding(horizontal = 20.dp, vertical = 20.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Column(
                                modifier = Modifier.weight(1.25f),
                                verticalArrangement = Arrangement.spacedBy(14.dp)
                            ) {
                                Text(
                                    text = "Lecciones de\neducación de\ncalidad gratuitas",
                                    fontSize = 16.sp,
                                    fontWeight = FontWeight.Black,
                                    color = Color(0xFF0F172A),
                                    lineHeight = 21.sp
                                )

                                Box(
                                    modifier = Modifier
                                        .shadow(elevation = 3.dp, shape = CircleShape)
                                        .clip(CircleShape)
                                        .background(Color(0xFFFBBF24))
                                        .clickable(onClick = onNavigateToTrainer)
                                        .padding(horizontal = 22.dp, vertical = 10.dp),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Text(
                                        text = "Comenzar",
                                        fontSize = 13.sp,
                                        fontWeight = FontWeight.Black,
                                        color = Color(0xFF1E293B)
                                    )
                                }
                            }

                            Box(
                                modifier = Modifier
                                    .weight(0.75f),
                                contentAlignment = Alignment.CenterEnd
                            ) {
                                Image(
                                    painter = painterResource(id = R.drawable.perrito_manchisenas),
                                    contentDescription = "Perrito ManchiSeñas",
                                    contentScale = ContentScale.Fit,
                                    modifier = Modifier.size(110.dp)
                                )
                            }
                        }
                    }
                } else {
                    // Tarjeta 2: Amarilla (Se asoma 12.dp a la derecha indicando que se puede deslizar)
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .defaultMinSize(minHeight = 166.dp)
                            .shadow(
                                elevation = 8.dp,
                                shape = RoundedCornerShape(24.dp),
                                ambientColor = Color(0x30FBBF24),
                                spotColor = Color(0x20000000)
                            )
                            .clip(RoundedCornerShape(24.dp))
                            .background(
                                Brush.horizontalGradient(
                                    listOf(Color(0xFFFBBF24), Color(0xFFF59E0B))
                                )
                            )
                            .padding(horizontal = 20.dp, vertical = 20.dp)
                    ) {
                        Column(
                            modifier = Modifier.fillMaxWidth(),
                            verticalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            Text(
                                text = "Practica en vivo\ncon el traductor\nde señas LSV",
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Black,
                                color = Color(0xFF0F172A),
                                lineHeight = 21.sp
                            )

                            Box(
                                modifier = Modifier
                                    .shadow(elevation = 3.dp, shape = CircleShape)
                                    .clip(CircleShape)
                                    .background(Color.White)
                                    .clickable(onClick = onNavigateToTranslator)
                                    .padding(horizontal = 22.dp, vertical = 10.dp),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = "Traducir",
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.Black,
                                    color = Color(0xFF0F172A)
                                )
                            }
                        }
                    }
                }
            }

            Spacer(modifier = Modifier.height(20.dp))

            // 3. SECCIÓN DE GAMIFICACIÓN UNIFICADA EN UNA SOLA TARJETA CON PROFUNDIDAD 3D (DuoCard)
            DuoCard(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 20.dp),
                backgroundColor = DuoSurface,
                borderColor = DuoBorder,
                cornerRadius = 24.dp,
                bottomDepth = 5.dp
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(4.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    // Cabecera "Gamificación" + chevron
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clickable(onClick = onNavigateToGames),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Text(
                            text = "Gamificación",
                            fontSize = 20.sp,
                            fontWeight = FontWeight.Black,
                            color = Color(0xFF0F172A)
                        )

                        Icon(
                            imageVector = Icons.AutoMirrored.Rounded.ArrowForwardIos,
                            contentDescription = "Ver más",
                            tint = Color(0xFF334155),
                            modifier = Modifier.size(16.dp)
                        )
                    }

                    // Sub-tarjeta 1: Trofeo + desafío diario + botón turquesa "Comenzar"
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(18.dp))
                            .background(Color(0xFFF1F5F9))
                            .padding(14.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            Box(
                                modifier = Modifier
                                    .size(72.dp)
                                    .clip(RoundedCornerShape(16.dp))
                                    .background(Color(0xFFFEF3C7)),
                                contentAlignment = Alignment.Center
                            ) {
                                Icon(
                                    imageVector = Icons.Rounded.EmojiEvents,
                                    contentDescription = "Trofeo",
                                    tint = Color(0xFFF59E0B),
                                    modifier = Modifier.size(44.dp)
                                )
                            }

                            Column(
                                modifier = Modifier.weight(1f),
                                verticalArrangement = Arrangement.spacedBy(6.dp)
                            ) {
                                Text(
                                    text = "Completa los desafíos\ndel día para obtener\nmás puntos",
                                    fontSize = 14.sp,
                                    fontWeight = FontWeight.Black,
                                    color = Color(0xFF1E293B),
                                    lineHeight = 18.sp
                                )

                                Text(
                                    text = "Progreso de hoy: ${uiState.todayProgress}/${uiState.dailyGoal} señas",
                                    fontSize = 11.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = Color(0xFF64748B)
                                )

                                Box(
                                    modifier = Modifier
                                        .align(Alignment.End)
                                        .shadow(elevation = 3.dp, shape = CircleShape)
                                        .clip(CircleShape)
                                        .background(Color(0xFF22D3F1))
                                        .clickable(onClick = onNavigateToGames)
                                        .padding(horizontal = 18.dp, vertical = 7.dp),
                                    contentAlignment = Alignment.Center
                                ) {
                                    Text(
                                        text = "Comenzar",
                                        fontSize = 12.sp,
                                        fontWeight = FontWeight.Black,
                                        color = Color.White
                                    )
                                }
                            }
                        }
                    }

                    // Sub-tarjeta 2: Retos + botón amarillo "Retos"
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(18.dp))
                            .background(Color(0xFFF1F5F9))
                            .padding(14.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.SpaceBetween
                        ) {
                            Text(
                                text = "Completa los desafíos del día para obtener insignias",
                                fontSize = 13.sp,
                                fontWeight = FontWeight.Bold,
                                color = Color(0xFF1E293B),
                                modifier = Modifier.weight(1f)
                            )

                            Spacer(modifier = Modifier.width(12.dp))

                            Box(
                                modifier = Modifier
                                    .shadow(elevation = 3.dp, shape = CircleShape)
                                    .clip(CircleShape)
                                    .background(Color(0xFFFBBF24))
                                    .clickable(onClick = onNavigateToGames)
                                    .padding(horizontal = 18.dp, vertical = 7.dp),
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = "Retos",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Black,
                                    color = Color(0xFF1E293B)
                                )
                            }
                        }
                    }
                }
            }
        }
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/home/HomeComponents.kt`
```kotlin
package com.example.traductorlsv.ui.screens.home

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.LocalFireDepartment
import androidx.compose.material.icons.rounded.EmojiEvents
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.traductorlsv.ui.components.ModernCard
import com.example.traductorlsv.ui.theme.*

/**
 * Botón circular / pill con sombra 3D suave para la fila de acciones rápidas.
 */
@Composable
fun HomeQuickAction(
    icon: ImageVector,
    label: String,
    onClick: () -> Unit,
    modifier: Modifier = Modifier,
    isHighlighted: Boolean = false,
    accentColor: Color = DuoTurquoise
) {
    val interactionSource = remember { MutableInteractionSource() }

    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = modifier.clickable(
            interactionSource = interactionSource,
            indication = null,
            onClick = onClick
        )
    ) {
        // Contenedor circular / squircle con sombra flotante 3D
        Box(
            modifier = Modifier
                .size(62.dp)
                .shadow(
                    elevation = if (isHighlighted) 10.dp else 6.dp,
                    shape = RoundedCornerShape(22.dp),
                    ambientColor = if (isHighlighted) accentColor.copy(alpha = 0.35f) else Color(0x15000000),
                    spotColor = if (isHighlighted) accentColor.copy(alpha = 0.5f) else Color(0x24000000)
                )
                .clip(RoundedCornerShape(22.dp))
                .background(if (isHighlighted) accentColor else DuoSurface),
            contentAlignment = Alignment.Center
        ) {
            Icon(
                imageVector = icon,
                contentDescription = label,
                tint = if (isHighlighted) DuoSurface else accentColor,
                modifier = Modifier.size(28.dp)
            )
        }

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = label,
            fontSize = 12.sp,
            fontWeight = FontWeight.Bold,
            color = DuoTextBlack
        )
    }
}

/**
 * Tarjeta de Gamificación grande con sombra 3D, ícono de trofeo y métricas de racha.
 */
@Composable
fun GamificationCard(
    streakDays: Int,
    todayProgress: Int,
    dailyGoal: Int,
    onContinueClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    ModernCard(
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(24.dp),
        elevation = 8.dp,
        shadowColor = Color(0x1F09E1FB)
    ) {
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .padding(18.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Contenedor dorado/amarillo con el Trofeo grande
            Box(
                modifier = Modifier
                    .size(68.dp)
                    .clip(RoundedCornerShape(20.dp))
                    .background(Color(0xFFFFF9E5)),
                contentAlignment = Alignment.Center
            ) {
                Icon(
                    imageVector = Icons.Rounded.EmojiEvents,
                    contentDescription = "Trofeo de Gamificación",
                    tint = DuoYellow,
                    modifier = Modifier.size(42.dp)
                )
            }

            Spacer(modifier = Modifier.width(16.dp))

            // Textos descriptivos y botón de acción
            Column(
                modifier = Modifier.weight(1f)
            ) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                ) {
                    Text(
                        text = "¡Racha Absoluta!",
                        fontSize = 16.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack
                    )
                    Icon(
                        imageVector = Icons.Filled.LocalFireDepartment,
                        contentDescription = null,
                        tint = DuoOrange,
                        modifier = Modifier.size(18.dp)
                    )
                }

                Spacer(modifier = Modifier.height(2.dp))

                Text(
                    text = if (streakDays == 1) "1 día consecutivo" else "$streakDays días consecutivos",
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Bold,
                    color = DuoOrange
                )

                Text(
                    text = "Progreso de hoy: $todayProgress / $dailyGoal señas",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Medium,
                    color = DuoTextGray
                )

                Spacer(modifier = Modifier.height(10.dp))

                // Botón turquesa "Continuar"
                Box(
                    modifier = Modifier
                        .shadow(
                            elevation = 4.dp,
                            shape = CircleShape,
                            spotColor = DuoTurquoiseDark
                        )
                        .clip(CircleShape)
                        .background(DuoTurquoise)
                        .clickable(onClick = onContinueClick)
                        .padding(horizontal = 18.dp, vertical = 7.dp),
                    contentAlignment = Alignment.Center
                ) {
                    Text(
                        text = "Continuar",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoSurface
                    )
                }
            }
        }
    }
}
```

### 3.5 Interfaz de Traducción y Entrenamiento Visual (Translator & Trainer)
> Layouts de cámara con overlay de guía gestual, tarjetas flotantes de predicción en tiempo real, visor de palabras y feedback dactilológico.

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/translator/TranslatorScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.translator

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.os.SystemClock
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.ImageAnalysis
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.CameraPreview
import com.example.traductorlsv.HandLandmarkOverlay
import com.example.traductorlsv.ui.components.*
import com.example.traductorlsv.ui.theme.*
import com.google.mediapipe.framework.image.BitmapImageBuilder

@Composable
fun TranslatorScreen(
    onNavigateBack: () -> Unit = {},
    modifier: Modifier = Modifier,
    viewModel: TranslatorViewModel = viewModel()
) {
    val context = LocalContext.current
    val uiState by viewModel.uiState.collectAsState()

    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            viewModel.setCameraPermission(granted)
        }
    )

    LaunchedEffect(Unit) {
        val granted = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        viewModel.setCameraPermission(granted)
        if (!granted) {
            permissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        if (uiState.hasCameraPermission) {
            val analyzer = remember(viewModel) {
                ImageAnalysis.Analyzer { imageProxy ->
                    val bitmap = imageProxy.toBitmap()
                    val matrix = android.graphics.Matrix()
                    matrix.postRotate(imageProxy.imageInfo.rotationDegrees.toFloat())
                    matrix.postScale(-1f, 1f, bitmap.width / 2f, bitmap.height / 2f)

                    val transformedBitmap = Bitmap.createBitmap(
                        bitmap, 0, 0, bitmap.width, bitmap.height, matrix, true
                    )

                    val mpImage = BitmapImageBuilder(transformedBitmap).build()
                    val timestampMs = SystemClock.uptimeMillis()

                    viewModel.recognizeFrame(mpImage, timestampMs)
                    imageProxy.close()
                }
            }

            // Capa 1: Vista de Cámara en vivo y landmarks
            Box(modifier = Modifier.fillMaxSize()) {
                CameraPreview(analyzer = analyzer)

                HandLandmarkOverlay(
                    result = uiState.gestureResult,
                    imageWidth = uiState.imageWidth,
                    imageHeight = uiState.imageHeight
                )
            }

            // Capa 2: Barra Superior (DuoTopBar)
            DuoTopBar(
                title = "Traductor LSV",
                onNavigateBack = onNavigateBack,
                backgroundColor = DuoSurface.copy(alpha = 0.95f),
                modifier = Modifier.align(Alignment.TopCenter),
                actions = {
                    DuoChip(
                        text = "EN VIVO",
                        icon = Icons.Filled.Bolt,
                        iconTint = DuoGreenDark,
                        backgroundColor = DuoGreenCardBg,
                        borderColor = DuoGreen,
                        textColor = DuoGreenDark
                    )
                }
            )

            // Capa 3: Panel Flotante Inferior de Traducción
            Column(
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth()
                    .navigationBarsPadding()
                    .padding(horizontal = 20.dp, vertical = 24.dp)
            ) {
                DuoCard(
                    modifier = Modifier.fillMaxWidth(),
                    backgroundColor = DuoSurface.copy(alpha = 0.96f),
                    borderColor = DuoBorder,
                    cornerRadius = 24.dp,
                    bottomDepth = 5.dp
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.Center,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        val isRecognized = uiState.translatedText != "..." && uiState.translatedText != "Esperando seña..."
                        Box(
                            modifier = Modifier
                                .size(10.dp)
                                .clip(CircleShape)
                                .background(if (isRecognized) DuoGreen else DuoTextLight)
                        )
                        Spacer(Modifier.width(8.dp))
                        Text(
                            text = "TRADUCCIÓN EN TIEMPO REAL",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextGray,
                            letterSpacing = 0.5.sp
                        )
                    }

                    Spacer(Modifier.height(8.dp))

                    val displayResult = if (uiState.datasetSize == 0) {
                        "¡Sin señas entrenadas!"
                    } else {
                        uiState.translatedText
                    }

                    Text(
                        text = displayResult,
                        color = when {
                            uiState.datasetSize == 0 -> DuoOrange
                            displayResult == "..." || displayResult == "Esperando seña..." -> DuoTextGray
                            else -> DuoGreenDark
                        },
                        fontSize = if (displayResult.length <= 3) 48.sp else 24.sp,
                        fontWeight = FontWeight.Black,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.fillMaxWidth()
                    )

                    Spacer(Modifier.height(4.dp))

                    Text(
                        text = if (uiState.datasetSize == 0) {
                            "Entrena señas en la sección Entrenador desde el Home"
                        } else {
                            "Posiciona tu mano frente a la cámara"
                        },
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = DuoTextLight,
                        textAlign = TextAlign.Center,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }

        } else {
            // Pantalla de Permisos
            Column(modifier = Modifier.fillMaxSize()) {
                DuoTopBar(
                    title = "Traductor LSV",
                    onNavigateBack = onNavigateBack
                )

                Box(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(24.dp),
                    contentAlignment = Alignment.Center
                ) {
                    DuoCard(
                        modifier = Modifier.fillMaxWidth(),
                        backgroundColor = DuoSurface,
                        cornerRadius = 24.dp,
                        bottomDepth = 6.dp
                    ) {
                        Column(
                            horizontalAlignment = Alignment.CenterHorizontally,
                            modifier = Modifier.padding(16.dp)
                        ) {
                            DuoIllustration(
                                icon = Icons.Filled.PhotoCamera,
                                color = DuoGreen,
                                size = 88.dp,
                                iconSizeRatio = 0.55f
                            )
                            Spacer(Modifier.height(16.dp))
                            Text(
                                text = "¡Habilita tu Cámara!",
                                fontSize = 22.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoTextBlack,
                                textAlign = TextAlign.Center
                            )
                            Spacer(Modifier.height(8.dp))
                            Text(
                                text = "TraductorLSV necesita la cámara para detectar los movimientos de tus manos y traducirlos al instante.",
                                fontSize = 14.sp,
                                fontWeight = FontWeight.Medium,
                                color = DuoTextGray,
                                textAlign = TextAlign.Center
                            )
                            Spacer(Modifier.height(24.dp))
                            DuoButton(
                                text = "PERMITIR CÁMARA",
                                onClick = { permissionLauncher.launch(Manifest.permission.CAMERA) },
                                backgroundColor = DuoGreen,
                                darkShadowColor = DuoGreenDark,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    }
                }
            }
        }
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/trainer/TrainerScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.trainer

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.os.SystemClock
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.ImageAnalysis
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.*
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.CameraPreview
import com.example.traductorlsv.HandLandmarkOverlay
import com.example.traductorlsv.ui.components.*
import com.example.traductorlsv.ui.theme.*
import com.google.mediapipe.framework.image.BitmapImageBuilder

@Composable
fun TrainerScreen(
    onNavigateBack: () -> Unit,
    modifier: Modifier = Modifier,
    viewModel: TrainerViewModel = viewModel()
) {
    val context = LocalContext.current
    val uiState by viewModel.uiState.collectAsState()

    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            viewModel.setCameraPermission(granted)
        }
    )

    LaunchedEffect(Unit) {
        val granted = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        viewModel.setCameraPermission(granted)
        if (!granted) {
            permissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        if (uiState.isRecordingModeActive) {
            // MODO GRABADOR ACTIVO: Vista de cámara + Panel de captura
            if (uiState.hasCameraPermission) {
                val analyzer = remember(viewModel) {
                    ImageAnalysis.Analyzer { imageProxy ->
                        val bitmap = imageProxy.toBitmap()
                        val matrix = android.graphics.Matrix()
                        matrix.postRotate(imageProxy.imageInfo.rotationDegrees.toFloat())
                        matrix.postScale(-1f, 1f, bitmap.width / 2f, bitmap.height / 2f)

                        val transformedBitmap = Bitmap.createBitmap(
                            bitmap, 0, 0, bitmap.width, bitmap.height, matrix, true
                        )

                        val mpImage = BitmapImageBuilder(transformedBitmap).build()
                        val timestampMs = SystemClock.uptimeMillis()

                        viewModel.recognizeFrame(mpImage, timestampMs)
                        imageProxy.close()
                    }
                }

                // Capa de Cámara y Landmarks
                Box(modifier = Modifier.fillMaxSize()) {
                    CameraPreview(analyzer = analyzer)

                    HandLandmarkOverlay(
                        result = uiState.gestureResult,
                        imageWidth = uiState.imageWidth,
                        imageHeight = uiState.imageHeight
                    )
                }

                // Barra Superior del Grabador
                DuoTopBar(
                    title = "Grabar Seña",
                    onNavigateBack = { viewModel.closeRecorder() },
                    backgroundColor = DuoSurface.copy(alpha = 0.95f),
                    modifier = Modifier.align(Alignment.TopCenter),
                    actions = {
                        DuoChip(
                            text = "GRABADOR",
                            icon = Icons.Filled.Videocam,
                            iconTint = DuoGreenDark,
                            backgroundColor = DuoGreenCardBg,
                            borderColor = DuoGreen,
                            textColor = DuoGreenDark
                        )
                    }
                )

                // Panel Flotante Inferior de Captura
                Column(
                    modifier = Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .navigationBarsPadding()
                        .padding(horizontal = 16.dp, vertical = 16.dp)
                ) {
                    DuoCard(
                        modifier = Modifier.fillMaxWidth(),
                        backgroundColor = DuoSurface.copy(alpha = 0.96f),
                        borderColor = DuoBorder,
                        cornerRadius = 24.dp,
                        bottomDepth = 5.dp
                    ) {
                        Text(
                            text = "CAPTURA DE MOVIMIENTO",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextGray,
                            letterSpacing = 0.5.sp
                        )

                        Spacer(Modifier.height(8.dp))

                        DuoTextField(
                            value = uiState.currentLabel,
                            onValueChange = { viewModel.setCurrentLabel(it) },
                            placeholder = "NOMBRE DE LA SEÑA (EJ. A, HOLA)",
                            modifier = Modifier.fillMaxWidth()
                        )

                        Spacer(Modifier.height(12.dp))

                        // Progreso durante la grabación de 30 frames
                        if (uiState.isRecording) {
                            DuoProgressBar(
                                progress = uiState.recordingProgress,
                                height = 14.dp,
                                progressColor = DuoYellow,
                                trackColor = DuoBorder,
                                modifier = Modifier.fillMaxWidth()
                            )
                            Spacer(Modifier.height(10.dp))
                        }

                        DuoButton(
                            text = if (uiState.isRecording) "GRABANDO (1s)..." else "GRABAR MUESTRA (1s)",
                            onClick = { viewModel.startRecording() },
                            backgroundColor = if (uiState.isRecording) DuoYellow else DuoGreen,
                            darkShadowColor = if (uiState.isRecording) DuoYellowDark else DuoGreenDark,
                            textColor = if (uiState.isRecording) DuoTextBlack else DuoSurface,
                            enabled = !uiState.isRecording,
                            modifier = Modifier.fillMaxWidth()
                        )

                        if (uiState.feedbackMessage.isNotEmpty()) {
                            Spacer(Modifier.height(10.dp))
                            DuoBanner(
                                message = uiState.feedbackMessage,
                                isRecording = uiState.isRecording
                            )
                        }
                    }
                }
            } else {
                // Solicitar permiso de cámara
                Column(modifier = Modifier.fillMaxSize()) {
                    DuoTopBar(
                        title = "Grabar Seña",
                        onNavigateBack = { viewModel.closeRecorder() }
                    )
                    Box(
                        modifier = Modifier
                            .fillMaxSize()
                            .padding(24.dp),
                        contentAlignment = Alignment.Center
                    ) {
                        DuoCard(
                            modifier = Modifier.fillMaxWidth(),
                            backgroundColor = DuoSurface,
                            cornerRadius = 24.dp,
                            bottomDepth = 6.dp
                        ) {
                            Column(
                                horizontalAlignment = Alignment.CenterHorizontally,
                                modifier = Modifier.padding(16.dp)
                            ) {
                                DuoIllustration(
                                    icon = Icons.Filled.PhotoCamera,
                                    color = DuoGreen,
                                    size = 88.dp,
                                    iconSizeRatio = 0.55f
                                )
                                Spacer(Modifier.height(16.dp))
                                Text(
                                    text = "Permiso Requerido",
                                    fontSize = 22.sp,
                                    fontWeight = FontWeight.Black,
                                    color = DuoTextBlack
                                )
                                Spacer(Modifier.height(8.dp))
                                Text(
                                    text = "Para grabar nuevas señas es necesario acceder a la cámara.",
                                    fontSize = 14.sp,
                                    color = DuoTextGray,
                                    textAlign = TextAlign.Center
                                )
                                Spacer(Modifier.height(20.dp))
                                DuoButton(
                                    text = "HABILITAR CÁMARA",
                                    onClick = { permissionLauncher.launch(Manifest.permission.CAMERA) },
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }
                        }
                    }
                }
            }
        } else {
            // PANTALLA PRINCIPAL DEL ENTRENADOR: Lista de Señas y Gestión del Dataset
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .statusBarsPadding()
                    .navigationBarsPadding()
            ) {
                // Barra superior
                DuoTopBar(
                    title = "Entrenador LSV",
                    onNavigateBack = onNavigateBack
                )

                LazyColumn(
                    modifier = Modifier
                        .fillMaxSize()
                        .padding(horizontal = 20.dp),
                    contentPadding = PaddingValues(vertical = 16.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp)
                ) {
                    // Tarjeta de Resumen y Botón de Nueva Seña
                    item {
                        DuoCard(
                            modifier = Modifier.fillMaxWidth(),
                            backgroundColor = DuoSurface,
                            borderColor = DuoBorder,
                            cornerRadius = 22.dp,
                            bottomDepth = 5.dp
                        ) {
                            Column(modifier = Modifier.padding(6.dp)) {
                                Row(
                                    modifier = Modifier.fillMaxWidth(),
                                    horizontalArrangement = Arrangement.SpaceBetween,
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    Column {
                                        Text(
                                            text = "DATASET LOCAL",
                                            fontSize = 12.sp,
                                            fontWeight = FontWeight.Black,
                                            color = DuoTextGray,
                                            letterSpacing = 0.5.sp
                                        )
                                        Text(
                                            text = "${uiState.signs.size} Señas registradas",
                                            fontSize = 20.sp,
                                            fontWeight = FontWeight.Black,
                                            color = DuoTextBlack
                                        )
                                    }

                                    DuoChip(
                                        text = "${uiState.totalSamples} muestras",
                                        icon = Icons.Filled.Storage,
                                        iconTint = DuoGreenDark,
                                        backgroundColor = DuoGreenCardBg,
                                        borderColor = DuoGreen,
                                        textColor = DuoGreenDark
                                    )
                                }

                                Spacer(Modifier.height(16.dp))

                                DuoButton(
                                    text = "+ NUEVA SEÑA",
                                    onClick = { viewModel.openRecorder() },
                                    backgroundColor = DuoGreen,
                                    darkShadowColor = DuoGreenDark,
                                    modifier = Modifier.fillMaxWidth()
                                )
                            }
                        }
                    }

                    // Mensaje de feedback si existe
                    if (uiState.feedbackMessage.isNotEmpty()) {
                        item {
                            DuoBanner(
                                message = uiState.feedbackMessage,
                                isRecording = false
                            )
                        }
                    }

                    // Encabezado de la lista
                    item {
                        Text(
                            text = "SEÑAS ENTRENADAS",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextGray,
                            letterSpacing = 0.5.sp,
                            modifier = Modifier.padding(top = 8.dp, bottom = 2.dp)
                        )
                    }

                    // Estado vacío cuando no hay señas
                    if (uiState.signs.isEmpty()) {
                        item {
                            DuoCard(
                                modifier = Modifier.fillMaxWidth(),
                                backgroundColor = DuoSurface,
                                cornerRadius = 24.dp,
                                bottomDepth = 4.dp
                            ) {
                                Column(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(24.dp),
                                    horizontalAlignment = Alignment.CenterHorizontally
                                ) {
                                    DuoIllustration(
                                        icon = Icons.Filled.School,
                                        color = DuoBlue,
                                        size = 80.dp,
                                        iconSizeRatio = 0.55f
                                    )
                                    Spacer(Modifier.height(16.dp))
                                    Text(
                                        text = "Tu dataset está vacío",
                                        fontSize = 18.sp,
                                        fontWeight = FontWeight.Black,
                                        color = DuoTextBlack
                                    )
                                    Spacer(Modifier.height(6.dp))
                                    Text(
                                        text = "Pulsa '+ NUEVA SEÑA' para grabar tus primeros gestos en tiempo real con la cámara.",
                                        fontSize = 14.sp,
                                        fontWeight = FontWeight.Medium,
                                        color = DuoTextGray,
                                        textAlign = TextAlign.Center
                                    )
                                }
                            }
                        }
                    } else {
                        // Tarjetas de señas existentes
                        items(uiState.signs, key = { it.label }) { sign ->
                            DuoCard(
                                modifier = Modifier.fillMaxWidth(),
                                backgroundColor = DuoSurface,
                                borderColor = DuoBorder,
                                cornerRadius = 18.dp,
                                bottomDepth = 4.dp
                            ) {
                                Row(
                                    modifier = Modifier
                                        .fillMaxWidth()
                                        .padding(horizontal = 12.dp, vertical = 8.dp),
                                    verticalAlignment = Alignment.CenterVertically
                                ) {
                                    DuoIllustration(
                                        icon = Icons.Filled.SignLanguage,
                                        color = DuoGreen,
                                        size = 46.dp,
                                        iconSizeRatio = 0.55f
                                    )

                                    Spacer(Modifier.width(14.dp))

                                    Column(modifier = Modifier.weight(1f)) {
                                        Text(
                                            text = sign.label,
                                            fontSize = 18.sp,
                                            fontWeight = FontWeight.Black,
                                            color = DuoTextBlack
                                        )
                                        Text(
                                            text = "${sign.sampleCount} ${if (sign.sampleCount == 1) "muestra" else "muestras"}",
                                            fontSize = 13.sp,
                                            fontWeight = FontWeight.Medium,
                                            color = DuoTextGray
                                        )
                                    }

                                    // Botón agregar más muestras a esta seña
                                    IconButton(
                                        onClick = { viewModel.openRecorder(sign.label) },
                                        modifier = Modifier
                                            .size(38.dp)
                                            .clip(CircleShape)
                                            .background(DuoBlue.copy(alpha = 0.12f))
                                    ) {
                                        Icon(
                                            imageVector = Icons.Filled.Videocam,
                                            contentDescription = "Grabar más",
                                            tint = DuoBlueDark,
                                            modifier = Modifier.size(20.dp)
                                        )
                                    }

                                    Spacer(Modifier.width(8.dp))

                                    // Botón eliminar seña
                                    IconButton(
                                        onClick = { viewModel.requestDeleteSign(sign.label) },
                                        modifier = Modifier
                                            .size(38.dp)
                                            .clip(CircleShape)
                                            .background(DuoRed.copy(alpha = 0.12f))
                                    ) {
                                        Icon(
                                            imageVector = Icons.Filled.Delete,
                                            contentDescription = "Eliminar seña",
                                            tint = DuoRedDark,
                                            modifier = Modifier.size(20.dp)
                                        )
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        // Diálogo de confirmación para eliminar seña
        if (uiState.signToDelete != null) {
            DuoDialog(
                title = "¿Eliminar seña?",
                message = "¿Estás seguro de que deseas eliminar todas las muestras de '${uiState.signToDelete}'? Esta acción no se puede deshacer.",
                confirmText = "ELIMINAR",
                onConfirm = { viewModel.confirmDelete() },
                dismissText = "CANCELAR",
                onDismiss = { viewModel.cancelDelete() },
                icon = Icons.Filled.Delete,
                iconColor = DuoRed
            )
        }
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/recorder/DatasetRecorderScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.recorder

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.os.SystemClock
import android.widget.Toast
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.ImageAnalysis
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.Undo
import androidx.compose.material.icons.rounded.*
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.core.content.ContextCompat
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.CameraPreview
import com.example.traductorlsv.HandLandmarkOverlay
import com.example.traductorlsv.ui.components.*
import com.example.traductorlsv.ui.theme.*
import com.google.mediapipe.framework.image.BitmapImageBuilder

/**
 * Pantalla interna de desarrollo para guiar la grabación de las 27 letras del alfabeto LSV
 * (A-Z + Ñ) con 15 muestras para letras estáticas y 12 para dinámicas (total 399),
 * generando el dataset oficial preloaded_dataset.json.
 */
@Composable
fun DatasetRecorderScreen(
    onNavigateBack: () -> Unit,
    modifier: Modifier = Modifier,
    viewModel: DatasetRecorderViewModel = viewModel()
) {
    val context = LocalContext.current
    val clipboardManager = LocalClipboardManager.current
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()

    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            viewModel.setCameraPermission(granted)
        }
    )

    LaunchedEffect(Unit) {
        val granted = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        viewModel.setCameraPermission(granted)
        if (!granted) {
            permissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        if (uiState.hasCameraPermission) {
            val analyzer = remember(viewModel) {
                ImageAnalysis.Analyzer { imageProxy ->
                    val bitmap = imageProxy.toBitmap()
                    val matrix = android.graphics.Matrix()
                    matrix.postRotate(imageProxy.imageInfo.rotationDegrees.toFloat())
                    matrix.postScale(-1f, 1f, bitmap.width / 2f, bitmap.height / 2f)

                    val transformedBitmap = Bitmap.createBitmap(
                        bitmap, 0, 0, bitmap.width, bitmap.height, matrix, true
                    )

                    val mpImage = BitmapImageBuilder(transformedBitmap).build()
                    val timestampMs = SystemClock.uptimeMillis()

                    viewModel.recognizeFrame(mpImage, timestampMs)
                    imageProxy.close()
                }
            }

            // Capa 1: Cámara y Overlay de Landmarks
            Box(modifier = Modifier.fillMaxSize()) {
                CameraPreview(analyzer = analyzer)

                HandLandmarkOverlay(
                    result = uiState.gestureResult,
                    imageWidth = uiState.imageWidth,
                    imageHeight = uiState.imageHeight
                )
            }
        } else {
            // Mensaje de permiso de cámara no concedido
            Box(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(24.dp),
                contentAlignment = Alignment.Center
            ) {
                DuoCard(
                    modifier = Modifier.fillMaxWidth(),
                    backgroundColor = DuoSurface,
                    borderColor = DuoBorder
                ) {
                    Column(
                        horizontalAlignment = Alignment.CenterHorizontally,
                        verticalArrangement = Arrangement.spacedBy(16.dp),
                        modifier = Modifier.padding(16.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.CameraAlt,
                            contentDescription = null,
                            tint = DuoRed,
                            modifier = Modifier.size(48.dp)
                        )
                        Text(
                            text = "Se requiere permiso de cámara para grabar las señas del dataset.",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Bold,
                            textAlign = TextAlign.Center,
                            color = DuoTextBlack
                        )
                        DuoButton(
                            text = "CONCEDER PERMISO",
                            onClick = { permissionLauncher.launch(Manifest.permission.CAMERA) },
                            modifier = Modifier.fillMaxWidth()
                        )
                    }
                }
            }
        }

        // Capa 2: Controles y paneles flotantes
        Column(
            modifier = Modifier
                .fillMaxSize()
                .statusBarsPadding()
                .navigationBarsPadding()
        ) {
            // Barra superior
            DuoTopBar(
                title = "Grabador LSV (Dev)",
                onNavigateBack = onNavigateBack,
                backgroundColor = DuoSurface.copy(alpha = 0.94f),
                actions = {
                    DuoChip(
                        text = "${uiState.totalSamplesRecorded} / ${DatasetRecorderViewModel.TOTAL_DATASET_TARGET}",
                        icon = Icons.Rounded.Layers,
                        iconTint = if (uiState.isDatasetFullyComplete) DuoGreenDark else DuoBlue,
                        backgroundColor = if (uiState.isDatasetFullyComplete) DuoGreenCardBg else DuoSurface,
                        borderColor = if (uiState.isDatasetFullyComplete) DuoGreen else DuoBorder,
                        textColor = if (uiState.isDatasetFullyComplete) DuoGreenDark else DuoTextBlack
                    )
                }
            )

            // Contenedor scrolleable para cards flotantes
            Column(
                modifier = Modifier
                    .weight(1f)
                    .verticalScroll(rememberScrollState())
                    .padding(horizontal = 16.dp, vertical = 8.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                // Notificación / Error flotante
                AnimatedVisibility(
                    visible = uiState.feedbackMessage != null || uiState.errorMessage != null,
                    enter = fadeIn(),
                    exit = fadeOut()
                ) {
                    val isError = uiState.errorMessage != null
                    val message = uiState.errorMessage ?: uiState.feedbackMessage ?: ""
                    Row(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .background(if (isError) DuoRedCardBg else DuoGreenCardBg)
                            .border(1.5.dp, if (isError) DuoRed else DuoGreen, RoundedCornerShape(12.dp))
                            .padding(horizontal = 14.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = if (isError) Icons.Rounded.Warning else Icons.Rounded.CheckCircle,
                            contentDescription = null,
                            tint = if (isError) DuoRedDark else DuoGreenDark,
                            modifier = Modifier.size(18.dp)
                        )
                        Spacer(modifier = Modifier.width(8.dp))
                        Text(
                            text = message,
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Bold,
                            color = if (isError) DuoRedDark else DuoGreenDark
                        )
                    }
                }

                // Card Principal: Letra Actual y Captura
                val spec = uiState.currentLetterSpec
                val currentSamples = uiState.currentLetterSamples

                DuoCard(
                    modifier = Modifier.fillMaxWidth(),
                    backgroundColor = DuoSurface.copy(alpha = 0.96f),
                    borderColor = DuoBorder,
                    cornerRadius = 22.dp
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Column {
                            Text(
                                text = "LETRA ACTUAL",
                                fontSize = 11.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoTextGray,
                                letterSpacing = 0.5.sp
                            )
                            Text(
                                text = "Letra '${spec.letter}'",
                                fontSize = 24.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoTextBlack
                            )
                        }

                        // Badge Estática / Dinámica
                        DuoChip(
                            text = if (spec.isDynamic) "DINÁMICA (30F)" else "ESTÁTICA (1F)",
                            icon = if (spec.isDynamic) Icons.Rounded.Videocam else Icons.Rounded.CameraAlt,
                            iconTint = if (spec.isDynamic) DuoOrange else DuoBlue,
                            backgroundColor = if (spec.isDynamic) DuoYellowCardBg else DuoSurface,
                            borderColor = if (spec.isDynamic) DuoOrange else DuoBlue.copy(alpha = 0.4f),
                            textColor = if (spec.isDynamic) DuoOrange else DuoBlue
                        )
                    }

                    Spacer(modifier = Modifier.height(12.dp))

                    // Visualización central de la letra y detección de mano
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        // Recuadro representativo de la letra
                        Box(
                            modifier = Modifier
                                .size(72.dp)
                                .clip(RoundedCornerShape(18.dp))
                                .background(DuoBgLight)
                                .border(2.dp, DuoBorder, RoundedCornerShape(18.dp)),
                            contentAlignment = Alignment.Center
                        ) {
                            Text(
                                text = spec.letter,
                                fontSize = 38.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoBlue
                            )
                        }

                        Spacer(modifier = Modifier.width(16.dp))

                        // Indicador de detección de mano y muestras
                        Column(modifier = Modifier.weight(1f)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Box(
                                    modifier = Modifier
                                        .size(10.dp)
                                        .clip(CircleShape)
                                        .background(if (uiState.hasHandDetected) DuoGreen else DuoRed)
                                )
                                Spacer(modifier = Modifier.width(6.dp))
                                Text(
                                    text = if (uiState.hasHandDetected) "Mano detectada en cámara" else "Esperando mano...",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = if (uiState.hasHandDetected) DuoGreenDark else DuoRed
                                )
                            }

                            Spacer(modifier = Modifier.height(8.dp))

                            Text(
                                text = "Muestras: ${currentSamples.size} / ${spec.targetSamples}",
                                fontSize = 13.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoTextBlack
                            )

                            Spacer(modifier = Modifier.height(6.dp))

                            // Círculos de estado de muestras con scroll horizontal para soportar 12-15 muestras
                            Row(
                                modifier = Modifier
                                    .fillMaxWidth()
                                    .horizontalScroll(rememberScrollState()),
                                horizontalArrangement = Arrangement.spacedBy(6.dp),
                                verticalAlignment = Alignment.CenterVertically
                            ) {
                                for (i in 0 until spec.targetSamples) {
                                    val isCaptured = i < currentSamples.size
                                    Box(
                                        modifier = Modifier
                                            .size(24.dp)
                                            .clip(CircleShape)
                                            .background(if (isCaptured) DuoGreen else DuoBgLight)
                                            .border(
                                                1.5.dp,
                                                if (isCaptured) DuoGreenDark else DuoBorder,
                                                CircleShape
                                            ),
                                        contentAlignment = Alignment.Center
                                    ) {
                                        if (isCaptured) {
                                            Icon(
                                                imageVector = Icons.Rounded.Check,
                                                contentDescription = null,
                                                tint = DuoSurface,
                                                modifier = Modifier.size(13.dp)
                                            )
                                        } else {
                                            Text(
                                                text = "${i + 1}",
                                                fontSize = 10.sp,
                                                fontWeight = FontWeight.Bold,
                                                color = DuoTextGray
                                            )
                                        }
                                    }
                                }
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(14.dp))

                    // Botón de Captura o Barra de Progreso Dinámico
                    if (uiState.isCapturing && spec.isDynamic) {
                        Column(
                            modifier = Modifier.fillMaxWidth(),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            Row(
                                modifier = Modifier.fillMaxWidth(),
                                horizontalArrangement = Arrangement.SpaceBetween
                            ) {
                                Text(
                                    text = "Grabando movimiento...",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Bold,
                                    color = DuoOrange
                                )
                                Text(
                                    text = "${(uiState.captureProgress * 100).toInt()}%",
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Black,
                                    color = DuoOrange
                                )
                            }
                            DuoProgressBar(
                                progress = uiState.captureProgress,
                                progressColor = DuoOrange,
                                height = 12.dp,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    } else if (uiState.isCurrentLetterComplete) {
                        Box(
                            modifier = Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(16.dp))
                                .background(DuoGreenCardBg)
                                .border(2.dp, DuoGreen, RoundedCornerShape(16.dp))
                                .padding(vertical = 12.dp),
                            contentAlignment = Alignment.Center
                        ) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(
                                    imageVector = Icons.Rounded.CheckCircle,
                                    contentDescription = null,
                                    tint = DuoGreenDark,
                                    modifier = Modifier.size(20.dp)
                                )
                                Spacer(modifier = Modifier.width(8.dp))
                                Text(
                                    text = "¡${spec.targetSamples} DE ${spec.targetSamples} MUESTRAS COMPLETADAS!",
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.Black,
                                    color = DuoGreenDark
                                )
                            }
                        }
                    } else {
                        DuoButton(
                            text = if (spec.isDynamic) "INICIAR GRABACIÓN (30 FRAMES)" else "CAPTURAR MUESTRA (1 FRAME)",
                            onClick = { viewModel.captureSample() },
                            backgroundColor = DuoGreen,
                            darkShadowColor = DuoGreenDark,
                            height = 48.dp,
                            modifier = Modifier.fillMaxWidth()
                        )
                    }

                    Spacer(modifier = Modifier.height(10.dp))

                    // Controles de navegación y deshacer
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        DuoButton(
                            text = "ANTERIOR",
                            onClick = { viewModel.previousLetter() },
                            enabled = uiState.currentLetterIndex > 0,
                            backgroundColor = DuoGrayButton,
                            darkShadowColor = DuoGrayButtonDark,
                            textColor = DuoTextBlack,
                            height = 42.dp,
                            modifier = Modifier.weight(1f)
                        )

                        if (currentSamples.isNotEmpty()) {
                            IconButton(
                                onClick = { viewModel.deleteLastSample() },
                                modifier = Modifier
                                    .size(42.dp)
                                    .clip(RoundedCornerShape(12.dp))
                                    .background(DuoRedCardBg)
                                    .border(1.5.dp, DuoRed, RoundedCornerShape(12.dp))
                            ) {
                                Icon(
                                    imageVector = Icons.AutoMirrored.Rounded.Undo,
                                    contentDescription = "Deshacer última muestra",
                                    tint = DuoRedDark,
                                    modifier = Modifier.size(20.dp)
                                )
                            }
                        }

                        DuoButton(
                            text = "SIGUIENTE",
                            onClick = { viewModel.nextLetter() },
                            enabled = uiState.currentLetterIndex < viewModel.allLetters.lastIndex,
                            backgroundColor = if (uiState.isCurrentLetterComplete) DuoBlue else DuoGrayButton,
                            darkShadowColor = if (uiState.isCurrentLetterComplete) DuoBlueDark else DuoGrayButtonDark,
                            textColor = if (uiState.isCurrentLetterComplete) DuoSurface else DuoTextBlack,
                            height = 42.dp,
                            modifier = Modifier.weight(1f)
                        )
                    }
                }

                // Card Inferior: Stepper Horizontal de 27 letras y Exportación
                DuoCard(
                    modifier = Modifier.fillMaxWidth(),
                    backgroundColor = DuoSurface.copy(alpha = 0.96f),
                    borderColor = DuoBorder,
                    cornerRadius = 22.dp
                ) {
                    Text(
                        text = "ALFABETO LSV (27 LETRAS)",
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextGray,
                        letterSpacing = 0.5.sp
                    )

                    Spacer(modifier = Modifier.height(10.dp))

                    // Lista horizontal de todas las letras
                    LazyRow(
                        horizontalArrangement = Arrangement.spacedBy(6.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        itemsIndexed(viewModel.allLetters) { index, letterSpec ->
                            val samplesCount = uiState.samplesPerLetter[letterSpec.letter]?.size ?: 0
                            val isCompleted = samplesCount >= letterSpec.targetSamples
                            val isSelected = index == uiState.currentLetterIndex

                            val bgColor = when {
                                isSelected -> DuoBlue
                                isCompleted -> DuoGreenCardBg
                                else -> DuoBgLight
                            }

                            val borderColor = when {
                                isSelected -> DuoBlueDark
                                isCompleted -> DuoGreen
                                else -> DuoBorder
                            }

                            val textColor = when {
                                isSelected -> DuoSurface
                                isCompleted -> DuoGreenDark
                                else -> DuoTextBlack
                            }

                            Box(
                                modifier = Modifier
                                    .size(38.dp)
                                    .clip(CircleShape)
                                    .background(bgColor)
                                    .border(2.dp, borderColor, CircleShape)
                                    .clickable { viewModel.selectLetter(index) },
                                contentAlignment = Alignment.Center
                            ) {
                                Text(
                                    text = letterSpec.letter,
                                    fontSize = 13.sp,
                                    fontWeight = FontWeight.Black,
                                    color = textColor
                                )
                            }
                        }
                    }

                    Spacer(modifier = Modifier.height(14.dp))

                    // Botón para Exportar JSON
                    val isComplete = uiState.isDatasetFullyComplete
                    val totalTarget = DatasetRecorderViewModel.TOTAL_DATASET_TARGET
                    DuoButton(
                        text = if (isComplete) "EXPORTAR JSON ($totalTarget/$totalTarget ✓)" else "EXPORTAR DATASET (${uiState.totalSamplesRecorded}/$totalTarget)",
                        onClick = { viewModel.exportDataset() },
                        enabled = uiState.totalSamplesRecorded > 0,
                        backgroundColor = if (isComplete) DuoGreen else DuoBlue,
                        darkShadowColor = if (isComplete) DuoGreenDark else DuoBlueDark,
                        height = 48.dp,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }
        }
    }

    // Diálogo de Exportación Exitosa
    if (uiState.exportSuccessDialogVisible && uiState.exportPath != null) {
        val path = uiState.exportPath!!
        Dialog(onDismissRequest = { viewModel.dismissExportDialog() }) {
            DuoCard(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(8.dp),
                backgroundColor = DuoSurface,
                borderColor = DuoBorder,
                cornerRadius = 24.dp
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(8.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    DuoIllustration(
                        icon = Icons.Rounded.FileDownload,
                        color = DuoGreen,
                        size = 64.dp
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Text(
                        text = "¡DATASET EXPORTADO!",
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    Text(
                        text = "Se exportaron ${uiState.totalSamplesRecorded} muestras en formato JSON compatible con Fase 10.5.",
                        fontSize = 13.sp,
                        textAlign = TextAlign.Center,
                        color = DuoTextGray
                    )

                    Spacer(modifier = Modifier.height(12.dp))

                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(12.dp))
                            .background(DuoBgLight)
                            .border(1.dp, DuoBorder, RoundedCornerShape(12.dp))
                            .padding(10.dp)
                    ) {
                        Text(
                            text = path,
                            fontSize = 11.sp,
                            fontFamily = FontFamily.Monospace,
                            color = DuoTextBlack
                        )
                    }

                    Spacer(modifier = Modifier.height(14.dp))

                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(8.dp)
                    ) {
                        DuoButton(
                            text = "COPIAR RUTA",
                            onClick = {
                                clipboardManager.setText(AnnotatedString(path))
                                Toast.makeText(context, "Ruta copiada al portapapeles", Toast.LENGTH_SHORT).show()
                            },
                            backgroundColor = DuoBlue,
                            darkShadowColor = DuoBlueDark,
                            height = 44.dp,
                            modifier = Modifier.weight(1f)
                        )

                        DuoButton(
                            text = "CERRAR",
                            onClick = { viewModel.dismissExportDialog() },
                            backgroundColor = DuoGrayButton,
                            darkShadowColor = DuoGrayButtonDark,
                            textColor = DuoTextBlack,
                            height = 44.dp,
                            modifier = Modifier.weight(1f)
                        )
                    }
                }
            }
        }
    }
}
```

### 3.6 Módulo Visual de Juegos y Gamificación (Games UI)
> Catálogo de minijuegos con estética Duolingo, tarjetas de juego 3D con badges de nivel, vistas de Adivina la Seña, Memoria y Contrarreloj.

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/games/Game.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Bolt
import androidx.compose.material.icons.rounded.EmojiEvents
import androidx.compose.material.icons.rounded.Psychology
import androidx.compose.material.icons.rounded.TrackChanges
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import com.example.traductorlsv.navigation.Route
import com.example.traductorlsv.ui.theme.DuoBlue
import com.example.traductorlsv.ui.theme.DuoGreen
import com.example.traductorlsv.ui.theme.DuoPurple
import com.example.traductorlsv.ui.theme.DuoYellow

/**
 * Modelo representativo de cada minijuego en el Hub de Juegos.
 */
sealed class Game(
    val route: String,
    val title: String,
    val subtitle: String,
    val icon: ImageVector,
    val color: Color,
    val available: Boolean  // false = "Próximamente"
) {
    object Guess : Game(
        route = Route.GameGuess.route,
        title = "Adivinanza",
        subtitle = "Haz la seña que te pedimos",
        icon = Icons.Rounded.TrackChanges,
        color = DuoGreen,
        available = true
    )

    object Memory : Game(
        route = Route.GameMemory.route,
        title = "Memoria",
        subtitle = "Repite la secuencia de señas",
        icon = Icons.Rounded.Psychology,
        color = DuoBlue,
        available = true
    )

    object Speed : Game(
        route = Route.GameSpeed.route,
        title = "Velocidad",
        subtitle = "Acierta todas en 30 segundos",
        icon = Icons.Rounded.Bolt,
        color = DuoYellow,
        available = true
    )

    object Challenge : Game(
        route = Route.GameChallenge.route,
        title = "Desafío",
        subtitle = "Modo experto con tiempo límite",
        icon = Icons.Rounded.EmojiEvents,
        color = DuoPurple,
        available = false
    )

    companion object {
        val all: List<Game> = listOf(Guess, Memory, Speed, Challenge)
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/games/GamesScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games

import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.SignLanguage
import androidx.compose.material.icons.filled.SportsEsports
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.R
import com.example.traductorlsv.ui.components.DuoButton
import com.example.traductorlsv.ui.components.DuoCard
import com.example.traductorlsv.ui.components.DuoIllustration
import com.example.traductorlsv.ui.theme.*

/**
 * Top bar estilo Duolingo que soporta `onBackClick = null` para pantallas de primer nivel.
 */
@Composable
fun DuoTopBar(
    title: String,
    onBackClick: (() -> Unit)?,
    modifier: Modifier = Modifier,
    backgroundColor: Color = Color.Transparent,
    showBottomBorder: Boolean = false,
    actions: @Composable RowScope.() -> Unit = {}
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .statusBarsPadding()
            .then(
                if (showBottomBorder) {
                    Modifier.drawBehind {
                        drawLine(
                            color = DuoBorder,
                            start = Offset(0f, size.height),
                            end = Offset(size.width, size.height),
                            strokeWidth = 2.dp.toPx()
                        )
                    }
                } else Modifier
            )
            .background(backgroundColor)
            .height(56.dp)
            .padding(horizontal = 20.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        if (onBackClick != null) {
            IconButton(
                onClick = onBackClick,
                modifier = Modifier
                    .size(40.dp)
                    .clip(CircleShape)
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = "Volver",
                    tint = DuoTextBlack,
                    modifier = Modifier.size(24.dp)
                )
            }
            Spacer(modifier = Modifier.width(8.dp))
        }

        Text(
            text = title,
            fontSize = 22.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            modifier = Modifier.weight(1f)
        )

        Row(
            verticalAlignment = Alignment.CenterVertically,
            content = actions
        )
    }
}

/**
 * Hub principal de juegos de práctica de Lengua de Señas Venezolana (LSV).
 */
@Composable
fun GamesScreen(
    onNavigateToGame: (String) -> Unit = {},
    onNavigateToTrainer: () -> Unit = {},
    viewModel: GamesViewModel = viewModel(),
    modifier: Modifier = Modifier
) {
    val uiState by viewModel.uiState.collectAsState()

    // Degradado vertical idéntico a HomeScreen (turquesa degradando hacia gris neutro suave)
    val backgroundGradient = Brush.verticalGradient(
        0.0f to Color(0xFF22D3F1),
        0.26f to Color(0xFF67E8F9).copy(alpha = 0.55f),
        0.48f to Color(0xFFEDF2F7),
        1.0f to Color(0xFFEDF2F7)
    )

    Box(
        modifier = modifier
            .fillMaxSize()
            .background(backgroundGradient)
    ) {
        Column(
            modifier = Modifier.fillMaxSize()
        ) {
            // Barra Superior integrada limpiamente con el degradado
            DuoTopBar(
                title = "Juegos",
                onBackClick = null,
                actions = {
                    val label = if (uiState.signsCount == 1) "1 seña" else "${uiState.signsCount} señas"
                    Row(
                        modifier = Modifier
                            .shadow(elevation = 3.dp, shape = CircleShape)
                            .clip(CircleShape)
                            .background(Color.White)
                            .border(1.5.dp, DuoBorder, CircleShape)
                            .padding(horizontal = 12.dp, vertical = 7.dp),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Filled.SignLanguage,
                            contentDescription = null,
                            tint = DuoGreen,
                            modifier = Modifier.size(17.dp)
                        )
                        Text(
                            text = label,
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextBlack
                        )
                    }
                }
            )

            // Contenido con Scroll
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .verticalScroll(rememberScrollState())
                    .padding(horizontal = 20.dp, vertical = 10.dp),
                verticalArrangement = Arrangement.spacedBy(18.dp)
            ) {
                // 1. Hero Card: Bienvenida a los desafíos con el perrito ManchiSeñas
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(22.dp))
                        .background(DuoCardBottom)
                ) {
                    Box(
                        modifier = Modifier
                            .fillMaxWidth()
                            .padding(bottom = 5.dp)
                            .clip(RoundedCornerShape(22.dp))
                            .background(Color.White)
                            .border(1.5.dp, DuoBorder, RoundedCornerShape(22.dp))
                            .padding(16.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Column(modifier = Modifier.weight(1f)) {
                                // Badge temático
                                Row(
                                    modifier = Modifier
                                        .clip(CircleShape)
                                        .background(Color(0xFFE0F7FA))
                                        .padding(horizontal = 9.dp, vertical = 4.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                    horizontalArrangement = Arrangement.spacedBy(4.dp)
                                ) {
                                    Icon(
                                        imageVector = Icons.Filled.SportsEsports,
                                        contentDescription = null,
                                        tint = DuoTurquoiseDark,
                                        modifier = Modifier.size(13.dp)
                                    )
                                    Text(
                                        text = "MODO PRÁCTICA",
                                        fontSize = 10.sp,
                                        fontWeight = FontWeight.Black,
                                        color = DuoTurquoiseDark,
                                        letterSpacing = 0.5.sp
                                    )
                                }

                                Spacer(modifier = Modifier.height(8.dp))

                                Text(
                                    text = "Aprende jugando",
                                    fontSize = 20.sp,
                                    fontWeight = FontWeight.Black,
                                    color = DuoTextBlack
                                )

                                Spacer(modifier = Modifier.height(4.dp))

                                Text(
                                    text = "Pon a prueba tus reflejos y memoria en señas con desafíos rápidos.",
                                    fontSize = 12.5.sp,
                                    fontWeight = FontWeight.Medium,
                                    color = DuoTextGray,
                                    lineHeight = 17.sp
                                )
                            }

                            Spacer(modifier = Modifier.width(10.dp))

                            // Mascota oficial
                            Image(
                                painter = painterResource(id = R.drawable.perrito_manchisenas),
                                contentDescription = "ManchiSeñas Juegos",
                                contentScale = ContentScale.Fit,
                                modifier = Modifier.size(86.dp)
                            )
                        }
                    }
                }

                // 2. Banner de estado vacío si no hay señas entrenadas
                if (!uiState.hasTrainedSigns) {
                    DuoCard(
                        backgroundColor = DuoSurface,
                        borderColor = DuoBorder,
                        cornerRadius = 22.dp,
                        bottomDepth = 5.dp,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier
                                .fillMaxWidth()
                                .padding(8.dp),
                            horizontalAlignment = Alignment.CenterHorizontally
                        ) {
                            DuoIllustration(
                                icon = Icons.Filled.School,
                                color = DuoOrange,
                                size = 64.dp,
                                iconSizeRatio = 0.55f
                            )

                            Spacer(modifier = Modifier.height(12.dp))

                            Text(
                                text = "Entrena algunas señas primero",
                                fontSize = 18.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoTextBlack,
                                textAlign = TextAlign.Center
                            )

                            Spacer(modifier = Modifier.height(6.dp))

                            Text(
                                text = "Para jugar a los minijuegos necesitas registrar señas en tu vocabulario.",
                                fontSize = 13.sp,
                                fontWeight = FontWeight.Medium,
                                color = DuoTextGray,
                                textAlign = TextAlign.Center,
                                lineHeight = 18.sp
                            )

                            Spacer(modifier = Modifier.height(16.dp))

                            DuoButton(
                                text = "IR AL ENTRENADOR",
                                onClick = onNavigateToTrainer,
                                backgroundColor = DuoGreen,
                                darkShadowColor = DuoGreenDark,
                                modifier = Modifier.fillMaxWidth()
                            )
                        }
                    }
                }

                // 3. Encabezado de la cuadrícula de minijuegos
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = "Minijuegos disponibles",
                        fontSize = 19.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack
                    )
                    Text(
                        text = "${Game.all.size} desafíos",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = DuoTextGray
                    )
                }

                // 4. Grid 2x2 de tarjetas táctiles de juego
                Column(
                    verticalArrangement = Arrangement.spacedBy(14.dp),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    val games = Game.all
                    for (i in games.indices step 2) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.spacedBy(14.dp)
                        ) {
                            val game1 = games[i]
                            Box(modifier = Modifier.weight(1f)) {
                                GameCard(
                                    game = game1,
                                    onClick = { onNavigateToGame(game1.route) }
                                )
                            }
                            if (i + 1 < games.size) {
                                val game2 = games[i + 1]
                                Box(modifier = Modifier.weight(1f)) {
                                    GameCard(
                                        game = game2,
                                        onClick = { onNavigateToGame(game2.route) }
                                    )
                                }
                            } else {
                                Spacer(modifier = Modifier.weight(1f))
                            }
                        }
                    }
                }

                // Espacio inferior para que la barra flotante no tape ninguna tarjeta al scrollear
                Spacer(modifier = Modifier.height(115.dp))
            }
        }
    }
}

private data class GameCardStyle(
    val shadowColor: Color,
    val badgeBg: Color,
    val badgeText: String,
    val badgeTextColor: Color
)

/**
 * Tarjeta individual táctil 3D con estética premium gamificada.
 */
@Composable
fun GameCard(
    game: Game,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val isEnabled = game.available
    val interactionSource = remember { MutableInteractionSource() }
    val isPressed by interactionSource.collectIsPressedAsState()

    val style = when (game) {
        Game.Guess -> GameCardStyle(
            shadowColor = DuoGreenDark,
            badgeBg = Color(0xFFDCFCE7),
            badgeText = "PRECISIÓN",
            badgeTextColor = DuoGreen
        )
        Game.Memory -> GameCardStyle(
            shadowColor = DuoBlueDark,
            badgeBg = Color(0xFFE0F2FE),
            badgeText = "MEMORIA",
            badgeTextColor = DuoBlue
        )
        Game.Speed -> GameCardStyle(
            shadowColor = DuoYellowDark,
            badgeBg = Color(0xFFFEF3C7),
            badgeText = "30 SEG",
            badgeTextColor = Color(0xFFD97706)
        )
        Game.Challenge -> GameCardStyle(
            shadowColor = Color(0xFFCBD5E1),
            badgeBg = Color(0xFFF1F5F9),
            badgeText = "EXPERTO",
            badgeTextColor = DuoTextLight
        )
    }

    val actualShadow = if (isEnabled) style.shadowColor else Color(0xFFCBD5E1)
    val pressOffsetY by animateDpAsState(
        targetValue = if (isPressed && isEnabled) 4.dp else 0.dp,
        animationSpec = spring(stiffness = Spring.StiffnessMedium),
        label = "pressOffset"
    )

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(196.dp)
            .clickable(
                interactionSource = interactionSource,
                indication = null,
                enabled = isEnabled,
                onClick = onClick
            )
    ) {
        // Capa inferior: Sombra 3D coloreada según el juego
        Box(
            modifier = Modifier
                .fillMaxSize()
                .clip(RoundedCornerShape(22.dp))
                .background(actualShadow)
        )

        // Capa superior: Cara de la tarjeta interactiva
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .fillMaxHeight()
                .padding(bottom = 5.dp)
                .offset(y = pressOffsetY)
                .clip(RoundedCornerShape(22.dp))
                .background(Color.White)
                .border(1.5.dp, DuoBorder, RoundedCornerShape(22.dp))
                .padding(14.dp)
        ) {
            Column(
                modifier = Modifier.fillMaxSize(),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                // Fila superior: Icono temático + Badge de estado
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    // Contenedor del icono con fondo pastel suave
                    Box(
                        modifier = Modifier
                            .size(44.dp)
                            .clip(RoundedCornerShape(13.dp))
                            .background(if (isEnabled) style.badgeBg else Color(0xFFF1F5F9)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = game.icon,
                            contentDescription = game.title,
                            tint = if (isEnabled) {
                                if (game == Game.Speed) Color(0xFFD97706) else game.color
                            } else {
                                DuoTextLight
                            },
                            modifier = Modifier.size(24.dp)
                        )
                    }

                    // Badge de estado (Próximamente o Tag temático)
                    if (!isEnabled) {
                        Row(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(Color(0xFFF1F5F9))
                                .padding(horizontal = 7.dp, vertical = 3.dp),
                            verticalAlignment = Alignment.CenterVertically,
                            horizontalArrangement = Arrangement.spacedBy(3.dp)
                        ) {
                            Icon(
                                imageVector = Icons.Rounded.Lock,
                                contentDescription = null,
                                tint = DuoTextLight,
                                modifier = Modifier.size(11.dp)
                            )
                            Text(
                                text = "PRONTO",
                                fontSize = 9.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoTextLight
                            )
                        }
                    } else {
                        Box(
                            modifier = Modifier
                                .clip(CircleShape)
                                .background(style.badgeBg)
                                .padding(horizontal = 7.dp, vertical = 3.dp)
                        ) {
                            Text(
                                text = style.badgeText,
                                fontSize = 9.sp,
                                fontWeight = FontWeight.Black,
                                color = style.badgeTextColor
                            )
                        }
                    }
                }

                // Textos centrales: Título y Subtítulo
                Column(
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = game.title,
                        fontSize = 17.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(
                        text = game.subtitle,
                        fontSize = 11.5.sp,
                        fontWeight = FontWeight.Medium,
                        color = DuoTextGray,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis,
                        lineHeight = 15.sp
                    )
                }

                // Botón inferior CTA (JUGAR / BLOQUEADO)
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(10.dp))
                        .background(
                            if (isEnabled) {
                                if (game == Game.Speed) Color(0xFFF59E0B) else game.color
                            } else {
                                Color(0xFFF1F5F9)
                            }
                        )
                        .padding(vertical = 6.dp),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    if (isEnabled) {
                        Text(
                            text = "JUGAR",
                            fontSize = 11.5.sp,
                            fontWeight = FontWeight.Black,
                            color = Color.White,
                            letterSpacing = 0.5.sp
                        )
                        Spacer(modifier = Modifier.width(4.dp))
                        Icon(
                            imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                            contentDescription = null,
                            tint = Color.White,
                            modifier = Modifier.size(12.dp)
                        )
                    } else {
                        Icon(
                            imageVector = Icons.Rounded.Lock,
                            contentDescription = null,
                            tint = DuoTextLight,
                            modifier = Modifier.size(12.dp)
                        )
                        Spacer(modifier = Modifier.width(4.dp))
                        Text(
                            text = "BLOQUEADO",
                            fontSize = 10.5.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextLight,
                            letterSpacing = 0.5.sp
                        )
                    }
                }
            }
        }
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/games/GamePlaceholderScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.traductorlsv.ui.components.DuoButton
import com.example.traductorlsv.ui.components.DuoCard
import com.example.traductorlsv.ui.components.DuoChip
import com.example.traductorlsv.ui.components.DuoIllustration
import com.example.traductorlsv.ui.components.DuoTopBar
import com.example.traductorlsv.ui.theme.*

/**
 * Pantalla placeholder estándar para los minijuegos mientras se desarrollan en Fases 7 y 8.
 */
@Composable
fun GamePlaceholderScreen(
    game: Game,
    onNavigateBack: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        // Barra Superior
        DuoTopBar(
            title = game.title,
            onNavigateBack = onNavigateBack
        )

        // Contenido Principal
        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(20.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(20.dp)
        ) {
            DuoCard(
                backgroundColor = DuoSurface,
                borderColor = DuoBorder,
                cornerRadius = 24.dp,
                bottomDepth = 6.dp,
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(16.dp),
                    horizontalAlignment = Alignment.CenterHorizontally
                ) {
                    DuoIllustration(
                        icon = game.icon,
                        color = game.color,
                        size = 100.dp,
                        iconSizeRatio = 0.55f
                    )

                    Spacer(modifier = Modifier.height(16.dp))

                    Text(
                        text = game.title,
                        fontSize = 24.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack,
                        textAlign = TextAlign.Center
                    )

                    Spacer(modifier = Modifier.height(6.dp))

                    Text(
                        text = game.subtitle,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Medium,
                        color = DuoTextGray,
                        textAlign = TextAlign.Center
                    )

                    Spacer(modifier = Modifier.height(16.dp))

                    if (game.available) {
                        DuoChip(
                            text = "PRÓXIMAMENTE",
                            icon = Icons.Filled.Timer,
                            iconTint = game.color,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = DuoTextBlack
                        )
                    } else {
                        DuoChip(
                            text = "BLOQUEADO",
                            icon = Icons.Filled.Lock,
                            iconTint = DuoTextGray,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = DuoTextGray
                        )
                    }

                    Spacer(modifier = Modifier.height(20.dp))

                    // Tarjeta interna explicativa de las reglas
                    DuoCard(
                        backgroundColor = DuoBgLight,
                        borderColor = DuoBorder,
                        cornerRadius = 16.dp,
                        bottomDepth = 2.dp,
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            verticalAlignment = Alignment.Top
                        ) {
                            DuoIllustration(
                                icon = Icons.Filled.Info,
                                color = DuoBlue,
                                size = 32.dp,
                                iconSizeRatio = 0.6f
                            )
                            Spacer(modifier = Modifier.width(10.dp))
                            Column(modifier = Modifier.weight(1f)) {
                                Text(
                                    text = "¿Cómo se jugará?",
                                    fontSize = 14.sp,
                                    fontWeight = FontWeight.Black,
                                    color = DuoTextBlack
                                )
                                Spacer(modifier = Modifier.height(4.dp))
                                Text(
                                    text = getGameDescription(game),
                                    fontSize = 12.sp,
                                    fontWeight = FontWeight.Normal,
                                    color = DuoTextGray,
                                    lineHeight = 17.sp
                                )
                            }
                        }
                    }
                }
            }

            // Botón para regresar al hub
            DuoButton(
                text = "VOLVER AL HUB",
                onClick = onNavigateBack,
                backgroundColor = game.color,
                modifier = Modifier.fillMaxWidth()
            )
        }
    }
}

private fun getGameDescription(game: Game): String {
    return when (game) {
        Game.Guess -> "El sistema te retará mostrando una seña objetivo de tu vocabulario. Tendrás que realizarla correctamente frente a la cámara y la inteligencia artificial evaluará tu postura en tiempo real."
        Game.Memory -> "Se presentará una secuencia de señas que aumentará de longitud en cada nivel. Memoriza el orden y repítelas frente a la cámara para ganar estrellas."
        Game.Speed -> "Tendrás 30 segundos en el cronómetro para acertar la mayor cantidad de señas posibles. ¡Demuestra tu agilidad y rompe tu propio récord!"
        Game.Challenge -> "Modo de dificultad avanzada con tiempo restringido y combinaciones complejas. Se desbloqueará en las siguientes fases del curso."
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/games/guess/GuessGameScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games.guess

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.os.SystemClock
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.ImageAnalysis
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.HourglassTop
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.School
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.CameraPreview
import com.example.traductorlsv.HandLandmarkOverlay
import com.example.traductorlsv.ui.components.*
import com.example.traductorlsv.ui.theme.*
import com.google.mediapipe.framework.image.BitmapImageBuilder

/**
 * Pantalla principal del minijuego de Adivinanza de Señas (Fase 7).
 */
@Composable
fun GuessGameScreen(
    onNavigateBack: () -> Unit,
    onNavigateToTrainer: () -> Unit = {},
    modifier: Modifier = Modifier,
    viewModel: GuessGameViewModel = viewModel()
) {
    val context = LocalContext.current
    val uiState by viewModel.uiState.collectAsState()

    // Manejo de retroceso del sistema
    BackHandler {
        val state = uiState.gameState
        if (state is GuessGameState.Finished || state is GuessGameState.Aborted) {
            onNavigateBack()
        } else {
            viewModel.requestExit()
        }
    }

    // Permisos de cámara
    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            viewModel.setCameraPermission(granted)
        }
    )

    LaunchedEffect(Unit) {
        val granted = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        viewModel.setCameraPermission(granted)
        if (!granted) {
            permissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    // Diálogo de confirmación para salir de la partida
    if (uiState.showExitDialog) {
        DuoDialog(
            title = "¿Abandonar partida?",
            message = "Perderás el progreso de las rondas completadas hasta ahora.",
            confirmText = "ABANDONAR",
            onConfirm = {
                viewModel.dismissExitDialog()
                onNavigateBack()
            },
            dismissText = "CONTINUAR",
            onDismiss = { viewModel.dismissExitDialog() },
            icon = Icons.Filled.Warning,
            iconColor = DuoRed,
            confirmButtonColor = DuoRed,
            confirmButtonDarkColor = DuoRedDark
        )
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        // Barra Superior adaptada al estado actual
        when (val state = uiState.gameState) {
            is GuessGameState.Playing -> {
                DuoTopBar(
                    title = "Adivinanza",
                    onNavigateBack = { viewModel.requestExit() },
                    actions = {
                        DuoChip(
                            text = "Ronda ${state.currentRound}/${state.totalRounds}",
                            icon = Icons.Filled.Star,
                            iconTint = DuoYellow,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = DuoTextBlack
                        )
                    }
                )
            }
            is GuessGameState.Success -> {
                DuoTopBar(
                    title = "Adivinanza",
                    onNavigateBack = { viewModel.requestExit() },
                    actions = {
                        DuoChip(
                            text = "Ronda ${state.currentRound}/${state.totalRounds}",
                            icon = Icons.Filled.Star,
                            iconTint = DuoYellow,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = DuoTextBlack
                        )
                    }
                )
            }
            is GuessGameState.Finished -> {
                DuoTopBar(
                    title = "Resultados",
                    onNavigateBack = onNavigateBack
                )
            }
            else -> {
                DuoTopBar(
                    title = "Adivinanza",
                    onNavigateBack = onNavigateBack
                )
            }
        }

        // Contenido según el estado del juego
        when (val state = uiState.gameState) {
            is GuessGameState.Countdown -> {
                CountdownView(seconds = state.secondsRemaining)
            }
            is GuessGameState.Playing -> {
                PlayingGameView(
                    state = state,
                    uiState = uiState,
                    viewModel = viewModel
                )
            }
            is GuessGameState.Success -> {
                SuccessRoundView(state = state)
            }
            is GuessGameState.Finished -> {
                FinishedGameView(
                    state = state,
                    onPlayAgain = { viewModel.restartGame() },
                    onBackToHub = onNavigateBack
                )
            }
            is GuessGameState.Aborted -> {
                AbortedGameView(
                    reason = state.reason,
                    onNavigateToTrainer = onNavigateToTrainer,
                    onBackToHub = onNavigateBack
                )
            }
        }
    }
}

/**
 * Vista de cuenta regresiva previa al inicio (3, 2, 1).
 */
@Composable
private fun CountdownView(seconds: Int) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.HourglassTop,
            color = DuoGreen,
            size = 110.dp,
            iconSizeRatio = 0.55f
        )

        Spacer(modifier = Modifier.height(24.dp))

        Text(
            text = "$seconds",
            fontSize = 72.sp,
            fontWeight = FontWeight.Black,
            color = DuoGreen,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(12.dp))

        Text(
            text = "¡Prepárate!",
            fontSize = 24.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Haz la seña que aparezca en pantalla frente a la cámara.",
            fontSize = 15.sp,
            fontWeight = FontWeight.Medium,
            color = DuoTextGray,
            textAlign = TextAlign.Center,
            lineHeight = 20.sp
        )
    }
}

/**
 * Vista activa de la ronda con cámara en vivo, seña objetivo y botón de salto.
 */
@Composable
private fun PlayingGameView(
    state: GuessGameState.Playing,
    uiState: GuessGameUiState,
    viewModel: GuessGameViewModel
) {
    val progress = (state.currentRound.toFloat()) / (state.totalRounds.toFloat())

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp, vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        // Barra de progreso de rondas
        DuoProgressBar(
            progress = progress,
            modifier = Modifier.fillMaxWidth()
        )

        // Tarjeta con la seña objetivo
        DuoCard(
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 20.dp,
            bottomDepth = 4.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 4.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = "HAZ LA SEÑA:",
                    fontSize = 13.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextGray,
                    letterSpacing = 1.sp
                )

                Spacer(modifier = Modifier.height(4.dp))

                Text(
                    text = state.targetSign.uppercase(),
                    fontSize = 42.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoGreen,
                    textAlign = TextAlign.Center
                )
            }
        }

        // Vista de Cámara con Landmarks
        Box(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .clip(RoundedCornerShape(24.dp))
                .background(DuoSurface)
        ) {
            if (uiState.hasCameraPermission) {
                val analyzer = remember(viewModel) {
                    ImageAnalysis.Analyzer { imageProxy ->
                        val bitmap = imageProxy.toBitmap()
                        val matrix = android.graphics.Matrix()
                        matrix.postRotate(imageProxy.imageInfo.rotationDegrees.toFloat())
                        matrix.postScale(-1f, 1f, bitmap.width / 2f, bitmap.height / 2f)

                        val transformedBitmap = Bitmap.createBitmap(
                            bitmap, 0, 0, bitmap.width, bitmap.height, matrix, true
                        )

                        val mpImage = BitmapImageBuilder(transformedBitmap).build()
                        val timestampMs = SystemClock.uptimeMillis()

                        viewModel.recognizeFrame(mpImage, timestampMs)
                        imageProxy.close()
                    }
                }

                CameraPreview(analyzer = analyzer)

                HandLandmarkOverlay(
                    result = uiState.gestureResult,
                    imageWidth = uiState.imageWidth,
                    imageHeight = uiState.imageHeight
                )
            } else {
                Column(
                    modifier = Modifier.fillMaxSize(),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    DuoIllustration(
                        icon = Icons.Filled.PhotoCamera,
                        color = DuoOrange,
                        size = 64.dp
                    )
                    Spacer(modifier = Modifier.height(12.dp))
                    Text(
                        text = "Permiso de cámara requerido",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = DuoTextBlack
                    )
                }
            }

            // Overlay inferior con detección en tiempo real
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .align(Alignment.BottomCenter)
                    .padding(12.dp)
            ) {
                DuoCard(
                    backgroundColor = DuoSurface.copy(alpha = 0.95f),
                    borderColor = DuoBorder,
                    cornerRadius = 16.dp,
                    bottomDepth = 2.dp,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "Detectando: ${state.detectedSign}",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextBlack
                        )

                        if (state.consecutiveMatches > 0) {
                            Text(
                                text = "¡Mantén la seña! (${state.consecutiveMatches}/3)",
                                fontSize = 13.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoGreen
                            )
                        }
                    }
                }
            }
        }

        // Botón de salto de ronda
        DuoButton(
            text = "SALTAR SEÑA",
            onClick = { viewModel.skipRound() },
            backgroundColor = DuoCardBottom,
            darkShadowColor = DuoBorder,
            textColor = DuoTextGray,
            height = 48.dp,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

/**
 * Vista de celebración breve tras acertar la seña.
 */
@Composable
private fun SuccessRoundView(state: GuessGameState.Success) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.CheckCircle,
            color = DuoGreen,
            size = 110.dp,
            iconSizeRatio = 0.6f
        )

        Spacer(modifier = Modifier.height(20.dp))

        Text(
            text = "¡Excelente!",
            fontSize = 32.sp,
            fontWeight = FontWeight.Black,
            color = DuoGreen,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Seña '${state.targetSign}' completada con éxito.",
            fontSize = 17.sp,
            fontWeight = FontWeight.Bold,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )
    }
}

/**
 * Pantalla de resumen final con aciertos, errores, precisión y opciones.
 */
@Composable
private fun FinishedGameView(
    state: GuessGameState.Finished,
    onPlayAgain: () -> Unit,
    onBackToHub: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        DuoIllustration(
            icon = Icons.Filled.EmojiEvents,
            color = DuoYellow,
            size = 100.dp,
            iconSizeRatio = 0.55f
        )

        Text(
            text = "¡Partida Completada!",
            fontSize = 26.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        // Tarjeta de Puntaje y Precisión
        DuoCard(
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 24.dp,
            bottomDepth = 4.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = "${(state.accuracy * 100).toInt()}%",
                    fontSize = 52.sp,
                    fontWeight = FontWeight.Black,
                    color = if (state.accuracy >= 0.7f) DuoGreen else DuoOrange
                )

                Text(
                    text = "PRECISIÓN GENERAL",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextGray,
                    letterSpacing = 1.sp
                )

                Spacer(modifier = Modifier.height(16.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "${state.correctCount}",
                            fontSize = 24.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoGreen
                        )
                        Text(
                            text = "Aciertos",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Medium,
                            color = DuoTextGray
                        )
                    }

                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "${state.totalRounds - state.correctCount}",
                            fontSize = 24.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoRed
                        )
                        Text(
                            text = "Errores",
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Medium,
                            color = DuoTextGray
                        )
                    }
                }
            }
        }

        // Lista de señas falladas para repasar
        if (state.failedSigns.isNotEmpty()) {
            DuoCard(
                backgroundColor = DuoSurface,
                borderColor = DuoBorder,
                cornerRadius = 20.dp,
                bottomDepth = 4.dp,
                modifier = Modifier.fillMaxWidth()
            ) {
                Column(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(8.dp)
                ) {
                    Text(
                        text = "SEÑAS PARA REPASAR",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextGray,
                        letterSpacing = 1.sp
                    )

                    Spacer(modifier = Modifier.height(8.dp))

                    Row(
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        state.failedSigns.distinct().forEach { sign ->
                            DuoChip(
                                text = sign,
                                textColor = DuoRed,
                                borderColor = DuoRed,
                                backgroundColor = DuoRedCardBg
                            )
                        }
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        // Botones de acción final
        DuoButton(
            text = "JUGAR OTRA VEZ",
            onClick = onPlayAgain,
            backgroundColor = DuoGreen,
            darkShadowColor = DuoGreenDark,
            modifier = Modifier.fillMaxWidth()
        )

        DuoButton(
            text = "VOLVER AL HUB",
            onClick = onBackToHub,
            backgroundColor = DuoSurface,
            darkShadowColor = DuoBorder,
            textColor = DuoTextBlack,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

/**
 * Vista cuando no hay señas disponibles o la partida fue abortada.
 */
@Composable
private fun AbortedGameView(
    reason: String,
    onNavigateToTrainer: () -> Unit,
    onBackToHub: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.Warning,
            color = DuoOrange,
            size = 90.dp,
            iconSizeRatio = 0.55f
        )

        Spacer(modifier = Modifier.height(20.dp))

        Text(
            text = "No se puede iniciar",
            fontSize = 24.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = reason,
            fontSize = 15.sp,
            fontWeight = FontWeight.Medium,
            color = DuoTextGray,
            textAlign = TextAlign.Center,
            lineHeight = 20.sp
        )

        Spacer(modifier = Modifier.height(28.dp))

        DuoButton(
            text = "IR AL ENTRENADOR",
            onClick = onNavigateToTrainer,
            backgroundColor = DuoGreen,
            darkShadowColor = DuoGreenDark,
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(12.dp))

        DuoButton(
            text = "VOLVER AL HUB",
            onClick = onBackToHub,
            backgroundColor = DuoSurface,
            darkShadowColor = DuoBorder,
            textColor = DuoTextBlack,
            modifier = Modifier.fillMaxWidth()
        )
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/games/memory/MemoryGameScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games.memory

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.os.SystemClock
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.ImageAnalysis
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.HourglassTop
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.Psychology
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.CameraPreview
import com.example.traductorlsv.HandLandmarkOverlay
import com.example.traductorlsv.ui.components.*
import com.example.traductorlsv.ui.theme.*
import com.google.mediapipe.framework.image.BitmapImageBuilder

/**
 * Pantalla del juego de Memoria Visual de Señas (Fase 8).
 */
@Composable
fun MemoryGameScreen(
    onNavigateBack: () -> Unit,
    onNavigateToTrainer: () -> Unit = {},
    modifier: Modifier = Modifier,
    viewModel: MemoryGameViewModel = viewModel()
) {
    val context = LocalContext.current
    val uiState by viewModel.uiState.collectAsState()

    // Manejo de retroceso del sistema
    BackHandler {
        val state = uiState.gameState
        if (state is MemoryGameState.Finished || state is MemoryGameState.Aborted) {
            onNavigateBack()
        } else {
            viewModel.requestExit()
        }
    }

    // Permisos de cámara
    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            viewModel.setCameraPermission(granted)
        }
    )

    LaunchedEffect(Unit) {
        val granted = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        viewModel.setCameraPermission(granted)
        if (!granted) {
            permissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    // Diálogo de confirmación para salir
    if (uiState.showExitDialog) {
        DuoDialog(
            title = "¿Abandonar partida?",
            message = "Perderás el progreso del nivel alcanzado en este intento.",
            confirmText = "ABANDONAR",
            onConfirm = {
                viewModel.dismissExitDialog()
                onNavigateBack()
            },
            dismissText = "CONTINUAR",
            onDismiss = { viewModel.dismissExitDialog() },
            icon = Icons.Filled.Warning,
            iconColor = DuoRed,
            confirmButtonColor = DuoRed,
            confirmButtonDarkColor = DuoRedDark
        )
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        // Barra Superior adaptada
        when (val state = uiState.gameState) {
            is MemoryGameState.ShowingSequence -> {
                DuoTopBar(
                    title = "Memoria",
                    onNavigateBack = { viewModel.requestExit() },
                    actions = {
                        DuoChip(
                            text = "Nivel ${state.level}",
                            icon = Icons.Filled.Psychology,
                            iconTint = DuoBlue,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = DuoTextBlack
                        )
                    }
                )
            }
            is MemoryGameState.Playing -> {
                DuoTopBar(
                    title = "Memoria",
                    onNavigateBack = { viewModel.requestExit() },
                    actions = {
                        DuoChip(
                            text = "Nivel ${state.level}",
                            icon = Icons.Filled.Psychology,
                            iconTint = DuoBlue,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = DuoTextBlack
                        )
                    }
                )
            }
            is MemoryGameState.LevelUp -> {
                DuoTopBar(
                    title = "Memoria",
                    onNavigateBack = { viewModel.requestExit() },
                    actions = {
                        DuoChip(
                            text = "Nivel ${state.nextLevel}",
                            icon = Icons.Filled.Psychology,
                            iconTint = DuoGreen,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = DuoTextBlack
                        )
                    }
                )
            }
            is MemoryGameState.Finished -> {
                DuoTopBar(
                    title = "Resultados",
                    onNavigateBack = onNavigateBack
                )
            }
            else -> {
                DuoTopBar(
                    title = "Memoria",
                    onNavigateBack = onNavigateBack
                )
            }
        }

        // Contenido según estado
        when (val state = uiState.gameState) {
            is MemoryGameState.Countdown -> {
                MemoryCountdownView(seconds = state.secondsRemaining)
            }
            is MemoryGameState.ShowingSequence -> {
                ShowingSequenceView(state = state)
            }
            is MemoryGameState.Playing -> {
                PlayingMemoryView(
                    state = state,
                    uiState = uiState,
                    viewModel = viewModel
                )
            }
            is MemoryGameState.LevelUp -> {
                LevelUpView(state = state)
            }
            is MemoryGameState.Finished -> {
                FinishedMemoryView(
                    state = state,
                    onPlayAgain = { viewModel.restartGame() },
                    onBackToHub = onNavigateBack
                )
            }
            is MemoryGameState.Aborted -> {
                AbortedMemoryView(
                    reason = state.reason,
                    onNavigateToTrainer = onNavigateToTrainer,
                    onBackToHub = onNavigateBack
                )
            }
        }
    }
}

@Composable
private fun MemoryCountdownView(seconds: Int) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.HourglassTop,
            color = DuoBlue,
            size = 110.dp,
            iconSizeRatio = 0.55f
        )

        Spacer(modifier = Modifier.height(24.dp))

        Text(
            text = "$seconds",
            fontSize = 72.sp,
            fontWeight = FontWeight.Black,
            color = DuoBlue,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(12.dp))

        Text(
            text = "¡Atención!",
            fontSize = 24.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Observa la secuencia de señas que aparecerá en pantalla.",
            fontSize = 15.sp,
            fontWeight = FontWeight.Medium,
            color = DuoTextGray,
            textAlign = TextAlign.Center
        )
    }
}

@Composable
private fun ShowingSequenceView(state: MemoryGameState.ShowingSequence) {
    val currentSign = state.sequence.getOrNull(state.currentShownIndex).orEmpty()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        Text(
            text = "MEMORIZA LA SECUENCIA",
            fontSize = 13.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextGray,
            letterSpacing = 1.sp
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Paso ${state.currentShownIndex + 1} de ${state.sequence.size}",
            fontSize = 17.sp,
            fontWeight = FontWeight.Bold,
            color = DuoBlue
        )

        Spacer(modifier = Modifier.height(24.dp))

        DuoCard(
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 24.dp,
            bottomDepth = 6.dp,
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 16.dp)
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(32.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = currentSign.uppercase(),
                    fontSize = 64.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoBlue,
                    textAlign = TextAlign.Center
                )

                Spacer(modifier = Modifier.height(20.dp))

                DuoProgressBar(
                    progress = state.progress,
                    progressColor = DuoBlue,
                    height = 10.dp,
                    modifier = Modifier.fillMaxWidth()
                )
            }
        }

        Spacer(modifier = Modifier.height(24.dp))

        // Indicadores de pasos
        Row(
            horizontalArrangement = Arrangement.spacedBy(8.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            state.sequence.indices.forEach { index ->
                val isCurrent = index == state.currentShownIndex
                val isPast = index < state.currentShownIndex
                Box(
                    modifier = Modifier
                        .size(if (isCurrent) 14.dp else 10.dp)
                        .clip(CircleShape)
                        .background(
                            when {
                                isCurrent -> DuoBlue
                                isPast -> DuoGreen
                                else -> DuoBorder
                            }
                        )
                )
            }
        }
    }
}

@Composable
private fun PlayingMemoryView(
    state: MemoryGameState.Playing,
    uiState: MemoryGameUiState,
    viewModel: MemoryGameViewModel
) {
    val progress = state.completedCount.toFloat() / state.sequence.size.toFloat()

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp, vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        // Progreso de la secuencia en este nivel
        DuoProgressBar(
            progress = progress,
            progressColor = DuoBlue,
            modifier = Modifier.fillMaxWidth()
        )

        // Tarjeta con indicadores de pasos completados y siguiente seña
        DuoCard(
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 20.dp,
            bottomDepth = 4.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(8.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = "REPRODUCE EN ORDEN:",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextGray,
                    letterSpacing = 1.sp
                )

                Spacer(modifier = Modifier.height(8.dp))

                Row(
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    state.sequence.forEachIndexed { index, sign ->
                        val isDone = index < state.completedCount
                        val isCurrent = index == state.completedCount

                        Box(
                            modifier = Modifier
                                .clip(RoundedCornerShape(12.dp))
                                .background(
                                    when {
                                        isDone -> DuoGreen
                                        isCurrent -> DuoBlue
                                        else -> DuoBgLight
                                    }
                                )
                                .padding(horizontal = 12.dp, vertical = 6.dp)
                        ) {
                            Text(
                                text = if (isDone) sign.uppercase() else if (isCurrent) "?" else "•",
                                color = if (isDone || isCurrent) DuoSurface else DuoTextGray,
                                fontSize = 16.sp,
                                fontWeight = FontWeight.Black
                            )
                        }
                    }
                }
            }
        }

        // Cámara en vivo con landmarks
        Box(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .clip(RoundedCornerShape(24.dp))
                .background(DuoSurface)
        ) {
            if (uiState.hasCameraPermission) {
                val analyzer = remember(viewModel) {
                    ImageAnalysis.Analyzer { imageProxy ->
                        val bitmap = imageProxy.toBitmap()
                        val matrix = android.graphics.Matrix()
                        matrix.postRotate(imageProxy.imageInfo.rotationDegrees.toFloat())
                        matrix.postScale(-1f, 1f, bitmap.width / 2f, bitmap.height / 2f)

                        val transformedBitmap = Bitmap.createBitmap(
                            bitmap, 0, 0, bitmap.width, bitmap.height, matrix, true
                        )

                        val mpImage = BitmapImageBuilder(transformedBitmap).build()
                        val timestampMs = SystemClock.uptimeMillis()

                        viewModel.recognizeFrame(mpImage, timestampMs)
                        imageProxy.close()
                    }
                }

                CameraPreview(analyzer = analyzer)

                HandLandmarkOverlay(
                    result = uiState.gestureResult,
                    imageWidth = uiState.imageWidth,
                    imageHeight = uiState.imageHeight
                )
            } else {
                Column(
                    modifier = Modifier.fillMaxSize(),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    DuoIllustration(
                        icon = Icons.Filled.PhotoCamera,
                        color = DuoOrange,
                        size = 64.dp
                    )
                    Spacer(modifier = Modifier.height(12.dp))
                    Text(
                        text = "Permiso de cámara requerido",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = DuoTextBlack
                    )
                }
            }

            // Overlay inferior
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .align(Alignment.BottomCenter)
                    .padding(12.dp)
            ) {
                DuoCard(
                    backgroundColor = DuoSurface.copy(alpha = 0.95f),
                    borderColor = DuoBorder,
                    cornerRadius = 16.dp,
                    bottomDepth = 2.dp,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "Detectando: ${state.detectedSign}",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextBlack
                        )

                        if (state.consecutiveMatches > 0) {
                            Text(
                                text = "¡Mantén la seña! (${state.consecutiveMatches}/3)",
                                fontSize = 13.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoGreen
                            )
                        }
                    }
                }
            }
        }

        // Botón Me Rindo
        DuoButton(
            text = "ME RINDO",
            onClick = { viewModel.giveUp() },
            backgroundColor = DuoCardBottom,
            darkShadowColor = DuoBorder,
            textColor = DuoTextGray,
            height = 48.dp,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

@Composable
private fun LevelUpView(state: MemoryGameState.LevelUp) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.CheckCircle,
            color = DuoGreen,
            size = 110.dp,
            iconSizeRatio = 0.6f
        )

        Spacer(modifier = Modifier.height(20.dp))

        Text(
            text = "¡Nivel Superado!",
            fontSize = 32.sp,
            fontWeight = FontWeight.Black,
            color = DuoGreen,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Preparando Nivel ${state.nextLevel}...",
            fontSize = 18.sp,
            fontWeight = FontWeight.Bold,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )
    }
}

@Composable
private fun FinishedMemoryView(
    state: MemoryGameState.Finished,
    onPlayAgain: () -> Unit,
    onBackToHub: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        DuoIllustration(
            icon = Icons.Filled.EmojiEvents,
            color = DuoBlue,
            size = 100.dp,
            iconSizeRatio = 0.55f
        )

        Text(
            text = "¡Juego Terminado!",
            fontSize = 26.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        DuoCard(
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 24.dp,
            bottomDepth = 4.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                if (state.isNewRecord) {
                    DuoChip(
                        text = "¡NUEVO RÉCORD!",
                        textColor = DuoGreen,
                        borderColor = DuoGreen,
                        backgroundColor = DuoGreenCardBg
                    )
                    Spacer(modifier = Modifier.height(10.dp))
                }

                Text(
                    text = "NIVEL ${state.maxLevelReached}",
                    fontSize = 44.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoBlue
                )

                Text(
                    text = "NIVEL MÁXIMO ALCANZADO",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextGray,
                    letterSpacing = 1.sp
                )

                Spacer(modifier = Modifier.height(16.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "${state.totalSignsMemorized}",
                            fontSize = 22.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextBlack
                        )
                        Text(
                            text = "Señas Memorizadas",
                            fontSize = 13.sp,
                            color = DuoTextGray
                        )
                    }

                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "Nivel ${state.bestLevel}",
                            fontSize = 22.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoBlue
                        )
                        Text(
                            text = "Mejor Histórico",
                            fontSize = 13.sp,
                            color = DuoTextGray
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        DuoButton(
            text = "JUGAR OTRA VEZ",
            onClick = onPlayAgain,
            backgroundColor = DuoBlue,
            darkShadowColor = DuoBlueDark,
            modifier = Modifier.fillMaxWidth()
        )

        DuoButton(
            text = "VOLVER AL HUB",
            onClick = onBackToHub,
            backgroundColor = DuoSurface,
            darkShadowColor = DuoBorder,
            textColor = DuoTextBlack,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

@Composable
private fun AbortedMemoryView(
    reason: String,
    onNavigateToTrainer: () -> Unit,
    onBackToHub: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.Warning,
            color = DuoOrange,
            size = 90.dp,
            iconSizeRatio = 0.55f
        )

        Spacer(modifier = Modifier.height(20.dp))

        Text(
            text = "No se puede iniciar",
            fontSize = 24.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = reason,
            fontSize = 15.sp,
            fontWeight = FontWeight.Medium,
            color = DuoTextGray,
            textAlign = TextAlign.Center,
            lineHeight = 20.sp
        )

        Spacer(modifier = Modifier.height(28.dp))

        DuoButton(
            text = "IR AL ENTRENADOR",
            onClick = onNavigateToTrainer,
            backgroundColor = DuoGreen,
            darkShadowColor = DuoGreenDark,
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(12.dp))

        DuoButton(
            text = "VOLVER AL HUB",
            onClick = onBackToHub,
            backgroundColor = DuoSurface,
            darkShadowColor = DuoBorder,
            textColor = DuoTextBlack,
            modifier = Modifier.fillMaxWidth()
        )
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/games/speed/SpeedGameScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games.speed

import android.Manifest
import android.content.pm.PackageManager
import android.graphics.Bitmap
import android.os.SystemClock
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.camera.core.ImageAnalysis
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Bolt
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.HourglassTop
import androidx.compose.material.icons.filled.PhotoCamera
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.CameraPreview
import com.example.traductorlsv.HandLandmarkOverlay
import com.example.traductorlsv.ui.components.*
import com.example.traductorlsv.ui.theme.*
import com.google.mediapipe.framework.image.BitmapImageBuilder

/**
 * Pantalla del juego de Velocidad de Señas contrarreloj (Fase 8).
 */
@Composable
fun SpeedGameScreen(
    onNavigateBack: () -> Unit,
    onNavigateToTrainer: () -> Unit = {},
    modifier: Modifier = Modifier,
    viewModel: SpeedGameViewModel = viewModel()
) {
    val context = LocalContext.current
    val uiState by viewModel.uiState.collectAsState()

    // Manejo de retroceso del sistema
    BackHandler {
        val state = uiState.gameState
        if (state is SpeedGameState.Finished || state is SpeedGameState.Aborted) {
            onNavigateBack()
        } else {
            viewModel.requestExit()
        }
    }

    // Permisos de cámara
    val permissionLauncher = rememberLauncherForActivityResult(
        contract = ActivityResultContracts.RequestPermission(),
        onResult = { granted ->
            viewModel.setCameraPermission(granted)
        }
    )

    LaunchedEffect(Unit) {
        val granted = ContextCompat.checkSelfPermission(
            context,
            Manifest.permission.CAMERA
        ) == PackageManager.PERMISSION_GRANTED
        viewModel.setCameraPermission(granted)
        if (!granted) {
            permissionLauncher.launch(Manifest.permission.CAMERA)
        }
    }

    // Diálogo de confirmación para salir
    if (uiState.showExitDialog) {
        DuoDialog(
            title = "¿Abandonar partida?",
            message = "El tiempo se detendrá y no se registrará este intento.",
            confirmText = "ABANDONAR",
            onConfirm = {
                viewModel.dismissExitDialog()
                onNavigateBack()
            },
            dismissText = "CONTINUAR",
            onDismiss = { viewModel.dismissExitDialog() },
            icon = Icons.Filled.Warning,
            iconColor = DuoRed,
            confirmButtonColor = DuoRed,
            confirmButtonDarkColor = DuoRedDark
        )
    }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        // Barra Superior adaptada
        when (val state = uiState.gameState) {
            is SpeedGameState.Playing -> {
                val timerColor = if (state.timeLeftSeconds <= 5) DuoRed else DuoYellow
                DuoTopBar(
                    title = "Velocidad",
                    onNavigateBack = { viewModel.requestExit() },
                    actions = {
                        DuoChip(
                            text = "${state.timeLeftSeconds}s",
                            icon = Icons.Filled.Timer,
                            iconTint = timerColor,
                            backgroundColor = DuoBgLight,
                            borderColor = DuoBorder,
                            textColor = if (state.timeLeftSeconds <= 5) DuoRed else DuoTextBlack
                        )
                    }
                )
            }
            is SpeedGameState.Finished -> {
                DuoTopBar(
                    title = "Resultados",
                    onNavigateBack = onNavigateBack
                )
            }
            else -> {
                DuoTopBar(
                    title = "Velocidad",
                    onNavigateBack = onNavigateBack
                )
            }
        }

        // Contenido según estado
        when (val state = uiState.gameState) {
            is SpeedGameState.Countdown -> {
                SpeedCountdownView(seconds = state.secondsRemaining)
            }
            is SpeedGameState.Playing -> {
                PlayingSpeedView(
                    state = state,
                    uiState = uiState,
                    viewModel = viewModel
                )
            }
            is SpeedGameState.Finished -> {
                FinishedSpeedView(
                    state = state,
                    onPlayAgain = { viewModel.restartGame() },
                    onBackToHub = onNavigateBack
                )
            }
            is SpeedGameState.Aborted -> {
                AbortedSpeedView(
                    reason = state.reason,
                    onNavigateToTrainer = onNavigateToTrainer,
                    onBackToHub = onNavigateBack
                )
            }
        }
    }
}

@Composable
private fun SpeedCountdownView(seconds: Int) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.HourglassTop,
            color = DuoYellow,
            size = 110.dp,
            iconSizeRatio = 0.55f
        )

        Spacer(modifier = Modifier.height(24.dp))

        Text(
            text = "$seconds",
            fontSize = 72.sp,
            fontWeight = FontWeight.Black,
            color = DuoYellowDark,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(12.dp))

        Text(
            text = "¡30 Segundos!",
            fontSize = 24.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = "Acierta tantas señas como puedas antes de que el reloj llegue a cero.",
            fontSize = 15.sp,
            fontWeight = FontWeight.Medium,
            color = DuoTextGray,
            textAlign = TextAlign.Center
        )
    }
}

@Composable
private fun PlayingSpeedView(
    state: SpeedGameState.Playing,
    uiState: SpeedGameUiState,
    viewModel: SpeedGameViewModel
) {
    val progress = (state.timeLeftSeconds.toFloat()) / 30f
    val barColor = if (state.timeLeftSeconds <= 5) DuoRed else DuoYellow

    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(horizontal = 16.dp, vertical = 10.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        // Barra de progreso del tiempo restante
        DuoProgressBar(
            progress = progress,
            progressColor = barColor,
            modifier = Modifier.fillMaxWidth()
        )

        // Tarjeta con seña actual y contador de aciertos
        DuoCard(
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 20.dp,
            bottomDepth = 4.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Row(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 4.dp, horizontal = 12.dp),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Column {
                    Text(
                        text = "HAZ LA SEÑA:",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextGray,
                        letterSpacing = 1.sp
                    )

                    Spacer(modifier = Modifier.height(2.dp))

                    Text(
                        text = state.currentSign.uppercase(),
                        fontSize = 38.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoYellowDark
                    )
                }

                Column(horizontalAlignment = Alignment.End) {
                    Text(
                        text = "${state.correctCount}",
                        fontSize = 34.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoGreen
                    )
                    Text(
                        text = "ACIERTOS",
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextGray
                    )
                }
            }
        }

        // Vista de cámara en vivo con landmarks
        Box(
            modifier = Modifier
                .weight(1f)
                .fillMaxWidth()
                .clip(RoundedCornerShape(24.dp))
                .background(DuoSurface)
        ) {
            if (uiState.hasCameraPermission) {
                val analyzer = remember(viewModel) {
                    ImageAnalysis.Analyzer { imageProxy ->
                        val bitmap = imageProxy.toBitmap()
                        val matrix = android.graphics.Matrix()
                        matrix.postRotate(imageProxy.imageInfo.rotationDegrees.toFloat())
                        matrix.postScale(-1f, 1f, bitmap.width / 2f, bitmap.height / 2f)

                        val transformedBitmap = Bitmap.createBitmap(
                            bitmap, 0, 0, bitmap.width, bitmap.height, matrix, true
                        )

                        val mpImage = BitmapImageBuilder(transformedBitmap).build()
                        val timestampMs = SystemClock.uptimeMillis()

                        viewModel.recognizeFrame(mpImage, timestampMs)
                        imageProxy.close()
                    }
                }

                CameraPreview(analyzer = analyzer)

                HandLandmarkOverlay(
                    result = uiState.gestureResult,
                    imageWidth = uiState.imageWidth,
                    imageHeight = uiState.imageHeight
                )
            } else {
                Column(
                    modifier = Modifier.fillMaxSize(),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.Center
                ) {
                    DuoIllustration(
                        icon = Icons.Filled.PhotoCamera,
                        color = DuoOrange,
                        size = 64.dp
                    )
                    Spacer(modifier = Modifier.height(12.dp))
                    Text(
                        text = "Permiso de cámara requerido",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Bold,
                        color = DuoTextBlack
                    )
                }
            }

            // Overlay inferior
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .align(Alignment.BottomCenter)
                    .padding(12.dp)
            ) {
                DuoCard(
                    backgroundColor = DuoSurface.copy(alpha = 0.95f),
                    borderColor = DuoBorder,
                    cornerRadius = 16.dp,
                    bottomDepth = 2.dp,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        verticalAlignment = Alignment.CenterVertically,
                        horizontalArrangement = Arrangement.SpaceBetween
                    ) {
                        Text(
                            text = "Detectando: ${state.detectedSign}",
                            fontSize = 15.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextBlack
                        )

                        if (state.consecutiveMatches > 0) {
                            Text(
                                text = "¡Mantén la seña! (${state.consecutiveMatches}/3)",
                                fontSize = 13.sp,
                                fontWeight = FontWeight.Black,
                                color = DuoGreen
                            )
                        }
                    }
                }
            }
        }

        // Botón de salto
        DuoButton(
            text = "SALTAR SEÑA",
            onClick = { viewModel.skipSign() },
            backgroundColor = DuoCardBottom,
            darkShadowColor = DuoBorder,
            textColor = DuoTextGray,
            height = 48.dp,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

@Composable
private fun FinishedSpeedView(
    state: SpeedGameState.Finished,
    onPlayAgain: () -> Unit,
    onBackToHub: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        DuoIllustration(
            icon = Icons.Filled.EmojiEvents,
            color = DuoYellow,
            size = 100.dp,
            iconSizeRatio = 0.55f
        )

        Text(
            text = "¡Tiempo Cumplido!",
            fontSize = 26.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        DuoCard(
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 24.dp,
            bottomDepth = 4.dp,
            modifier = Modifier.fillMaxWidth()
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(16.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                if (state.isNewRecord) {
                    DuoChip(
                        text = "¡NUEVO RÉCORD!",
                        textColor = DuoGreen,
                        borderColor = DuoGreen,
                        backgroundColor = DuoGreenCardBg
                    )
                    Spacer(modifier = Modifier.height(10.dp))
                }

                Text(
                    text = "${state.finalScore}",
                    fontSize = 56.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoYellowDark
                )

                Text(
                    text = "SEÑAS ACERTADAS EN 30 SEGUNDOS",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextGray,
                    letterSpacing = 1.sp
                )

                Spacer(modifier = Modifier.height(16.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceEvenly
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "${state.finalScore * 2}",
                            fontSize = 22.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoTextBlack
                        )
                        Text(
                            text = "Señas / Minuto",
                            fontSize = 13.sp,
                            color = DuoTextGray
                        )
                    }

                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(
                            text = "${state.bestScore}",
                            fontSize = 22.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoYellowDark
                        )
                        Text(
                            text = "Mejor Récord",
                            fontSize = 13.sp,
                            color = DuoTextGray
                        )
                    }
                }
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        DuoButton(
            text = "JUGAR OTRA VEZ",
            onClick = onPlayAgain,
            backgroundColor = DuoYellow,
            darkShadowColor = DuoYellowDark,
            textColor = DuoTextBlack,
            modifier = Modifier.fillMaxWidth()
        )

        DuoButton(
            text = "VOLVER AL HUB",
            onClick = onBackToHub,
            backgroundColor = DuoSurface,
            darkShadowColor = DuoBorder,
            textColor = DuoTextBlack,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

@Composable
private fun AbortedSpeedView(
    reason: String,
    onNavigateToTrainer: () -> Unit,
    onBackToHub: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center
    ) {
        DuoIllustration(
            icon = Icons.Filled.Warning,
            color = DuoOrange,
            size = 90.dp,
            iconSizeRatio = 0.55f
        )

        Spacer(modifier = Modifier.height(20.dp))

        Text(
            text = "No se puede iniciar",
            fontSize = 24.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            textAlign = TextAlign.Center
        )

        Spacer(modifier = Modifier.height(8.dp))

        Text(
            text = reason,
            fontSize = 15.sp,
            fontWeight = FontWeight.Medium,
            color = DuoTextGray,
            textAlign = TextAlign.Center,
            lineHeight = 20.sp
        )

        Spacer(modifier = Modifier.height(28.dp))

        DuoButton(
            text = "IR AL ENTRENADOR",
            onClick = onNavigateToTrainer,
            backgroundColor = DuoGreen,
            darkShadowColor = DuoGreenDark,
            modifier = Modifier.fillMaxWidth()
        )

        Spacer(modifier = Modifier.height(12.dp))

        DuoButton(
            text = "VOLVER AL HUB",
            onClick = onBackToHub,
            backgroundColor = DuoSurface,
            darkShadowColor = DuoBorder,
            textColor = DuoTextBlack,
            modifier = Modifier.fillMaxWidth()
        )
    }
}
```

### 3.7 Pantallas de Métricas, Progreso y Perfil de Usuario (Stats & Profile)
> Gráficas de actividad semanal, medallas y vitrina de logros en cuadrícula, gestión visual del perfil y configuraciones.

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/stats/StatsScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.stats

import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.rounded.CheckCircle
import androidx.compose.material.icons.rounded.EmojiEvents
import androidx.compose.material.icons.rounded.LocalFireDepartment
import androidx.compose.material.icons.rounded.Lock
import androidx.compose.material.icons.rounded.Psychology
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.SportsEsports
import androidx.compose.material.icons.rounded.Star
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.R
import com.example.traductorlsv.ui.components.DuoCard
import com.example.traductorlsv.ui.components.DuoIllustration
import com.example.traductorlsv.ui.theme.*

@Composable
fun StatsScreen(
    modifier: Modifier = Modifier,
    viewModel: StatsViewModel = viewModel()
) {
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val scrollState = rememberScrollState()

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        // TopBar institucional estilo Duolingo
        DuoTopBar(
            title = "Estadísticas",
            onBackClick = null
        )

        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(scrollState)
                .padding(horizontal = 20.dp, vertical = 16.dp),
            verticalArrangement = Arrangement.spacedBy(20.dp)
        ) {
            // Header con Perrito ManchiSeñas
            StatsMascotHeader()

            // Grid 2x2 de Resumen General
            StatsSummaryGrid(
                currentStreak = uiState.currentStreak,
                longestStreak = uiState.longestStreak,
                totalSigns = uiState.totalSignsLearned,
                totalGames = uiState.totalGamesPlayed
            )

            // Gráfico semanal de actividad (Últimos 7 días)
            WeeklyActivityChart(
                daysActivity = uiState.last7DaysActivity,
                maxCount = uiState.maxWeeklyCount
            )

            // Sección de Logros
            AchievementsSection(
                achievements = uiState.achievements
            )

            Spacer(modifier = Modifier.height(16.dp))
        }
    }
}

/**
 * TopBar con soporte para pantallas de primer nivel (sin botón atrás).
 */
@Composable
private fun DuoTopBar(
    title: String,
    onBackClick: (() -> Unit)?,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .statusBarsPadding()
            .drawBehind {
                drawLine(
                    color = DuoBorder,
                    start = Offset(0f, size.height),
                    end = Offset(size.width, size.height),
                    strokeWidth = 2.dp.toPx()
                )
            }
            .background(DuoSurface)
            .height(56.dp)
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        if (onBackClick != null) {
            IconButton(
                onClick = onBackClick,
                modifier = Modifier
                    .size(40.dp)
                    .clip(CircleShape)
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = "Volver",
                    tint = DuoTextBlack,
                    modifier = Modifier.size(24.dp)
                )
            }
            Spacer(modifier = Modifier.width(8.dp))
        }

        Text(
            text = title,
            fontSize = 20.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            modifier = Modifier.weight(1f)
        )
    }
}

/**
 * Header superior con el personaje oficial Perrito ManchiSeñas y mensaje motivador.
 */
@Composable
private fun StatsMascotHeader() {
    DuoCard(
        modifier = Modifier.fillMaxWidth(),
        backgroundColor = DuoSurface,
        borderColor = DuoBorder
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            // Cargar el personaje oficial Perrito ManchiSeñas
            Image(
                painter = painterResource(id = R.drawable.perrito_manchisenas),
                contentDescription = "Perrito ManchiSeñas",
                contentScale = ContentScale.Fit,
                modifier = Modifier.size(84.dp)
            )

            Spacer(modifier = Modifier.width(16.dp))

            Column(modifier = Modifier.weight(1f)) {
                Text(
                    text = "¡TU PROGRESO LSV!",
                    fontSize = 17.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoGreenDark
                )
                Spacer(modifier = Modifier.height(4.dp))
                Text(
                    text = "Cada seña y partida te acerca a dominar la comunicación.",
                    fontSize = 13.sp,
                    color = DuoTextGray,
                    fontWeight = FontWeight.Bold,
                    lineHeight = 17.sp
                )
            }
        }
    }
}

/**
 * Grid 2x2 de métricas principales.
 */
@Composable
private fun StatsSummaryGrid(
    currentStreak: Int,
    longestStreak: Int,
    totalSigns: Int,
    totalGames: Int
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            MetricCard(
                icon = Icons.Rounded.LocalFireDepartment,
                iconColor = DuoOrange,
                value = "$currentStreak",
                unit = if (currentStreak == 1) "DÍA" else "DÍAS",
                title = "Racha actual",
                modifier = Modifier.weight(1f)
            )
            MetricCard(
                icon = Icons.Rounded.EmojiEvents,
                iconColor = DuoYellow,
                value = "$longestStreak",
                unit = if (longestStreak == 1) "DÍA" else "DÍAS",
                title = "Mejor racha",
                modifier = Modifier.weight(1f)
            )
        }

        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            MetricCard(
                icon = Icons.Rounded.School,
                iconColor = DuoBlue,
                value = "$totalSigns",
                unit = "SEÑAS",
                title = "Vocabulario",
                modifier = Modifier.weight(1f)
            )
            MetricCard(
                icon = Icons.Rounded.SportsEsports,
                iconColor = DuoGreen,
                value = "$totalGames",
                unit = "PARTIDAS",
                title = "Jugadas",
                modifier = Modifier.weight(1f)
            )
        }
    }
}

@Composable
private fun MetricCard(
    icon: ImageVector,
    iconColor: Color,
    value: String,
    unit: String,
    title: String,
    modifier: Modifier = Modifier
) {
    DuoCard(
        modifier = modifier,
        backgroundColor = DuoSurface,
        borderColor = DuoBorder
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically
        ) {
            DuoIllustration(
                icon = icon,
                color = iconColor,
                size = 46.dp,
                iconSizeRatio = 0.55f
            )

            Spacer(modifier = Modifier.width(12.dp))

            Column {
                Row(
                    verticalAlignment = Alignment.Bottom
                ) {
                    Text(
                        text = value,
                        fontSize = 22.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Text(
                        text = unit,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.Black,
                        color = iconColor,
                        modifier = Modifier.padding(bottom = 3.dp)
                    )
                }
                Text(
                    text = title,
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = DuoTextGray
                )
            }
        }
    }
}

/**
 * Gráfico de barras de actividad para los últimos 7 días.
 */
@Composable
private fun WeeklyActivityChart(
    daysActivity: List<DayActivity>,
    maxCount: Int
) {
    DuoCard(
        modifier = Modifier.fillMaxWidth(),
        backgroundColor = DuoSurface,
        borderColor = DuoBorder
    ) {
        Text(
            text = "ACTIVIDAD ESTA SEMANA",
            fontSize = 15.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack
        )
        Text(
            text = "Traducciones y partidas completadas",
            fontSize = 12.sp,
            color = DuoTextGray,
            fontWeight = FontWeight.Medium
        )

        Spacer(modifier = Modifier.height(20.dp))

        // Contenedor del gráfico de 7 columnas
        Row(
            modifier = Modifier
                .fillMaxWidth()
                .height(130.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.Bottom
        ) {
            daysActivity.forEach { day ->
                DayBarColumn(
                    day = day,
                    maxCount = maxCount,
                    modifier = Modifier.weight(1f)
                )
            }
        }
    }
}

@Composable
private fun DayBarColumn(
    day: DayActivity,
    maxCount: Int,
    modifier: Modifier = Modifier
) {
    val barHeightRatio = if (maxCount > 0 && day.count > 0) {
        (day.count.toFloat() / maxCount.toFloat()).coerceIn(0.12f, 1f)
    } else {
        0f
    }

    Column(
        modifier = modifier.fillMaxHeight(),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Bottom
    ) {
        // Conteo sobre la barra
        if (day.count > 0) {
            Text(
                text = "${day.count}",
                fontSize = 11.sp,
                fontWeight = FontWeight.Black,
                color = if (day.isToday) DuoGreenDark else DuoTextGray,
                modifier = Modifier.padding(bottom = 4.dp)
            )
        } else {
            Spacer(modifier = Modifier.height(16.dp))
        }

        // Barra gráfica vertical
        Box(
            modifier = Modifier
                .width(18.dp)
                .height(76.dp)
                .clip(RoundedCornerShape(8.dp))
                .background(DuoBorder.copy(alpha = 0.5f)),
            contentAlignment = Alignment.BottomCenter
        ) {
            if (barHeightRatio > 0f) {
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .fillMaxHeight(barHeightRatio)
                        .clip(RoundedCornerShape(8.dp))
                        .background(if (day.isToday) DuoGreen else DuoGreen.copy(alpha = 0.85f))
                )
            } else {
                // Barra mínima para días sin actividad
                Box(
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(4.dp)
                        .clip(RoundedCornerShape(2.dp))
                        .background(DuoBorder)
                )
            }
        }

        Spacer(modifier = Modifier.height(8.dp))

        // Nombre del día
        Box(
            modifier = Modifier
                .clip(RoundedCornerShape(6.dp))
                .background(if (day.isToday) DuoGreen.copy(alpha = 0.15f) else Color.Transparent)
                .padding(horizontal = 4.dp, vertical = 2.dp)
        ) {
            Text(
                text = day.dayOfWeek,
                fontSize = 11.sp,
                fontWeight = if (day.isToday) FontWeight.Black else FontWeight.Bold,
                color = if (day.isToday) DuoGreenDark else DuoTextGray
            )
        }
    }
}

/**
 * Sección de Logros obtenidos y por desbloquear.
 */
@Composable
private fun AchievementsSection(
    achievements: List<AchievementUi>
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween
        ) {
            Text(
                text = "TUS LOGROS",
                fontSize = 15.sp,
                fontWeight = FontWeight.Black,
                color = DuoTextBlack
            )
            val unlockedCount = achievements.count { it.isUnlocked }
            Text(
                text = "$unlockedCount / ${achievements.size}",
                fontSize = 13.sp,
                fontWeight = FontWeight.Black,
                color = DuoGreenDark
            )
        }

        achievements.forEach { achievement ->
            AchievementItemCard(achievement = achievement)
        }
    }
}

@Composable
private fun AchievementItemCard(
    achievement: AchievementUi
) {
    val icon = when (achievement.iconName) {
        "School" -> Icons.Rounded.School
        "SportsEsports" -> Icons.Rounded.SportsEsports
        "LocalFireDepartment" -> Icons.Rounded.LocalFireDepartment
        "Bolt" -> Icons.Rounded.Star
        "Psychology" -> Icons.Rounded.Psychology
        else -> Icons.Rounded.EmojiEvents
    }

    val iconColor = when (achievement.iconName) {
        "School" -> DuoBlue
        "SportsEsports" -> DuoGreen
        "LocalFireDepartment" -> DuoOrange
        "Bolt" -> DuoYellow
        "Psychology" -> DuoPurple
        else -> DuoGreen
    }

    DuoCard(
        modifier = Modifier
            .fillMaxWidth()
            .then(if (!achievement.isUnlocked) Modifier.alpha(0.55f) else Modifier),
        backgroundColor = DuoSurface,
        borderColor = if (achievement.isUnlocked) iconColor.copy(alpha = 0.4f) else DuoBorder
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Box(contentAlignment = Alignment.Center) {
                DuoIllustration(
                    icon = icon,
                    color = if (achievement.isUnlocked) iconColor else DuoGrayButton,
                    size = 52.dp,
                    iconSizeRatio = 0.55f
                )
                if (!achievement.isUnlocked) {
                    Box(
                        modifier = Modifier
                            .size(24.dp)
                            .clip(CircleShape)
                            .background(DuoTextBlack.copy(alpha = 0.7f)),
                        contentAlignment = Alignment.Center
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Lock,
                            contentDescription = "Bloqueado",
                            tint = Color.White,
                            modifier = Modifier.size(14.dp)
                        )
                    }
                }
            }

            Spacer(modifier = Modifier.width(14.dp))

            Column(modifier = Modifier.weight(1f)) {
                Row(
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween,
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text(
                        text = achievement.title,
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    if (achievement.isUnlocked) {
                        Icon(
                            imageVector = Icons.Rounded.CheckCircle,
                            contentDescription = "Completado",
                            tint = DuoGreen,
                            modifier = Modifier.size(18.dp)
                        )
                    }
                }
                Spacer(modifier = Modifier.height(2.dp))
                Text(
                    text = achievement.description,
                    fontSize = 12.sp,
                    color = DuoTextGray,
                    fontWeight = FontWeight.Medium,
                    lineHeight = 16.sp
                )
            }
        }
    }
}
```

#### Archivo de Diseño: `app/src/main/java/com/example/traductorlsv/ui/screens/profile/ProfileScreen.kt`
```kotlin
package com.example.traductorlsv.ui.screens.profile

import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.rounded.DeleteForever
import androidx.compose.material.icons.rounded.Edit
import androidx.compose.material.icons.rounded.Person
import androidx.compose.material.icons.rounded.Refresh
import androidx.compose.material.icons.automirrored.rounded.VolumeUp
import androidx.compose.material.icons.rounded.Vibration
import androidx.compose.material.icons.rounded.Warning
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.example.traductorlsv.ui.components.*
import com.example.traductorlsv.ui.theme.*

@Composable
fun ProfileScreen(
    onNavigateToRecorder: (() -> Unit)? = null,
    modifier: Modifier = Modifier,
    viewModel: ProfileViewModel = viewModel()
) {
    val context = LocalContext.current
    val uiState by viewModel.uiState.collectAsStateWithLifecycle()
    val scrollState = rememberScrollState()

    var devClickCount by remember { mutableIntStateOf(0) }

    // Estados para diálogos
    var showEditNameDialog by remember { mutableStateOf(false) }
    var tempName by remember { mutableStateOf("") }
    var showResetProgressDialog by remember { mutableStateOf(false) }
    var showClearDatasetDialog by remember { mutableStateOf(false) }

    Column(
        modifier = modifier
            .fillMaxSize()
            .background(DuoBgLight)
    ) {
        // TopBar institucional
        DuoTopBar(
            title = "Perfil",
            onBackClick = null
        )

        Column(
            modifier = Modifier
                .fillMaxSize()
                .verticalScroll(scrollState)
                .padding(horizontal = 20.dp, vertical = 16.dp),
            verticalArrangement = Arrangement.spacedBy(20.dp)
        ) {
            // Cabecera del Usuario (Avatar, Nombre y Barra de XP/Nivel)
            UserProfileHeaderCard(
                userName = uiState.userName,
                level = uiState.level,
                currentXp = uiState.currentLevelXp,
                nextLevelXp = uiState.nextLevelXp,
                totalXp = uiState.xp,
                progress = uiState.levelProgress,
                onEditNameClick = {
                    tempName = uiState.userName
                    showEditNameDialog = true
                }
            )

            // Ajustes de Aplicación (Sonido y Vibración)
            SettingsSection(
                soundEnabled = uiState.soundEnabled,
                vibrationEnabled = uiState.vibrationEnabled,
                onSoundToggle = { viewModel.setSoundEnabled(it) },
                onVibrationToggle = { viewModel.setVibrationEnabled(it) }
            )

            // Zona de Peligro (Reiniciar Progreso / Borrar Vocabulario)
            DangerZoneSection(
                onResetProgressClick = { showResetProgressDialog = true },
                onClearDatasetClick = { showClearDatasetDialog = true }
            )

            // Acceso oculto de desarrollador (7 toques en la versión)
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(vertical = 12.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    text = "v1.0.0",
                    fontSize = 12.sp,
                    fontWeight = FontWeight.Bold,
                    color = DuoTextGray.copy(alpha = 0.6f),
                    modifier = Modifier.clickable {
                        devClickCount++
                        if (devClickCount in 5..6) {
                            val remaining = 7 - devClickCount
                            Toast.makeText(
                                context,
                                "Estás a $remaining toque${if (remaining > 1) "s" else ""} de ser desarrollador",
                                Toast.LENGTH_SHORT
                            ).show()
                        } else if (devClickCount >= 7) {
                            devClickCount = 0
                            Toast.makeText(
                                context,
                                "¡Modo desarrollador activado!",
                                Toast.LENGTH_SHORT
                            ).show()
                            onNavigateToRecorder?.invoke()
                        }
                    }
                )
            }

            Spacer(modifier = Modifier.height(16.dp))
        }
    }

    // Diálogo para editar nombre de usuario
    if (showEditNameDialog) {
        EditNameDialog(
            currentName = tempName,
            onNameChange = { tempName = it },
            onConfirm = {
                viewModel.updateUserName(tempName)
                showEditNameDialog = false
            },
            onDismiss = { showEditNameDialog = false }
        )
    }

    // Diálogo de confirmación: Reiniciar Progreso
    if (showResetProgressDialog) {
        DuoDialog(
            title = "¿Reiniciar progreso?",
            message = "Se reiniciarán tus rachas, estadísticas y partidas jugadas. Tu vocabulario de señas entrenadas NO se borrará.",
            confirmText = "REINICIAR",
            onConfirm = {
                viewModel.resetProgress()
                showResetProgressDialog = false
            },
            dismissText = "CANCELAR",
            onDismiss = { showResetProgressDialog = false },
            icon = Icons.Rounded.Refresh,
            iconColor = DuoRed,
            confirmButtonColor = DuoRed,
            confirmButtonDarkColor = DuoRedDark
        )
    }

    // Diálogo de confirmación: Borrar Dataset
    if (showClearDatasetDialog) {
        DuoDialog(
            title = "¿Borrar vocabulario?",
            message = "Se eliminarán todas las señas entrenadas en tu vocabulario. El traductor dejará de reconocerlas. Tus rachas y estadísticas NO se borrarán.",
            confirmText = "BORRAR SEÑAS",
            onConfirm = {
                viewModel.clearDataset()
                showClearDatasetDialog = false
            },
            dismissText = "CANCELAR",
            onDismiss = { showClearDatasetDialog = false },
            icon = Icons.Rounded.DeleteForever,
            iconColor = DuoRed,
            confirmButtonColor = DuoRed,
            confirmButtonDarkColor = DuoRedDark
        )
    }
}

/**
 * TopBar para pantallas de navegación primaria.
 */
@Composable
private fun DuoTopBar(
    title: String,
    onBackClick: (() -> Unit)?,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier
            .fillMaxWidth()
            .statusBarsPadding()
            .drawBehind {
                drawLine(
                    color = DuoBorder,
                    start = Offset(0f, size.height),
                    end = Offset(size.width, size.height),
                    strokeWidth = 2.dp.toPx()
                )
            }
            .background(DuoSurface)
            .height(56.dp)
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        if (onBackClick != null) {
            IconButton(
                onClick = onBackClick,
                modifier = Modifier
                    .size(40.dp)
                    .clip(CircleShape)
            ) {
                Icon(
                    imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                    contentDescription = "Volver",
                    tint = DuoTextBlack,
                    modifier = Modifier.size(24.dp)
                )
            }
            Spacer(modifier = Modifier.width(8.dp))
        }

        Text(
            text = title,
            fontSize = 20.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextBlack,
            modifier = Modifier.weight(1f)
        )
    }
}

/**
 * Tarjeta superior con avatar, nombre editable y progreso de nivel (XP).
 */
@Composable
private fun UserProfileHeaderCard(
    userName: String,
    level: Int,
    currentXp: Int,
    nextLevelXp: Int,
    totalXp: Int,
    progress: Float,
    onEditNameClick: () -> Unit
) {
    DuoCard(
        modifier = Modifier.fillMaxWidth(),
        backgroundColor = DuoSurface,
        borderColor = DuoBorder
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            verticalAlignment = Alignment.CenterVertically
        ) {
            DuoIllustration(
                icon = Icons.Rounded.Person,
                color = DuoBlue,
                size = 72.dp,
                iconSizeRatio = 0.55f
            )

            Spacer(modifier = Modifier.width(16.dp))

            Column(modifier = Modifier.weight(1f)) {
                Row(
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text(
                        text = userName,
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack,
                        modifier = Modifier.weight(1f, fill = false)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    IconButton(
                        onClick = onEditNameClick,
                        modifier = Modifier.size(28.dp)
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Edit,
                            contentDescription = "Editar nombre",
                            tint = DuoBlue,
                            modifier = Modifier.size(18.dp)
                        )
                    }
                }

                Spacer(modifier = Modifier.height(2.dp))

                Row(
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .background(DuoGreen.copy(alpha = 0.15f))
                            .padding(horizontal = 8.dp, vertical = 2.dp)
                    ) {
                        Text(
                            text = "NIVEL $level",
                            fontSize = 12.sp,
                            fontWeight = FontWeight.Black,
                            color = DuoGreenDark
                        )
                    }
                    Spacer(modifier = Modifier.width(8.dp))
                    Text(
                        text = "$totalXp XP acumulados",
                        fontSize = 12.sp,
                        fontWeight = FontWeight.Bold,
                        color = DuoTextGray
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(16.dp))

        // Barra de experiencia hacia el siguiente nivel
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "Progreso del Nivel $level",
                fontSize = 12.sp,
                fontWeight = FontWeight.Bold,
                color = DuoTextGray
            )
            Text(
                text = "$currentXp / $nextLevelXp XP",
                fontSize = 12.sp,
                fontWeight = FontWeight.Black,
                color = DuoTextBlack
            )
        }

        Spacer(modifier = Modifier.height(6.dp))

        DuoProgressBar(
            progress = progress,
            progressColor = DuoGreen,
            height = 12.dp,
            modifier = Modifier.fillMaxWidth()
        )
    }
}

/**
 * Sección de Ajustes (Sonido y Vibración).
 */
@Composable
private fun SettingsSection(
    soundEnabled: Boolean,
    vibrationEnabled: Boolean,
    onSoundToggle: (Boolean) -> Unit,
    onVibrationToggle: (Boolean) -> Unit
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Text(
            text = "PREFERENCIAS",
            fontSize = 14.sp,
            fontWeight = FontWeight.Black,
            color = DuoTextGray,
            letterSpacing = 0.5.sp
        )

        DuoCard(
            modifier = Modifier.fillMaxWidth(),
            backgroundColor = DuoSurface,
            borderColor = DuoBorder
        ) {
            Column(
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                // Fila de Sonido
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = Icons.AutoMirrored.Rounded.VolumeUp,
                            contentDescription = null,
                            tint = DuoBlue,
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(modifier = Modifier.width(12.dp))
                        Column {
                            Text(
                                text = "Efectos de sonido",
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Bold,
                                color = DuoTextBlack
                            )
                            Text(
                                text = "Sonidos al acertar o fallar señas",
                                fontSize = 12.sp,
                                color = DuoTextGray
                            )
                        }
                    }

                    Switch(
                        checked = soundEnabled,
                        onCheckedChange = onSoundToggle,
                        colors = SwitchDefaults.colors(
                            checkedThumbColor = DuoSurface,
                            checkedTrackColor = DuoGreen,
                            uncheckedThumbColor = DuoSurface,
                            uncheckedTrackColor = DuoBorder
                        )
                    )
                }

                HorizontalDivider(color = DuoBorder.copy(alpha = 0.5f), thickness = 1.dp)

                // Fila de Vibración
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Row(
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(
                            imageVector = Icons.Rounded.Vibration,
                            contentDescription = null,
                            tint = DuoOrange,
                            modifier = Modifier.size(24.dp)
                        )
                        Spacer(modifier = Modifier.width(12.dp))
                        Column {
                            Text(
                                text = "Vibración háptica",
                                fontSize = 15.sp,
                                fontWeight = FontWeight.Bold,
                                color = DuoTextBlack
                            )
                            Text(
                                text = "Respuesta táctil durante el juego",
                                fontSize = 12.sp,
                                color = DuoTextGray
                            )
                        }
                    }

                    Switch(
                        checked = vibrationEnabled,
                        onCheckedChange = onVibrationToggle,
                        colors = SwitchDefaults.colors(
                            checkedThumbColor = DuoSurface,
                            checkedTrackColor = DuoGreen,
                            uncheckedThumbColor = DuoSurface,
                            uncheckedTrackColor = DuoBorder
                        )
                    )
                }
            }
        }
    }
}

/**
 * Sección Zona de Peligro para reseteos controlados.
 */
@Composable
private fun DangerZoneSection(
    onResetProgressClick: () -> Unit,
    onClearDatasetClick: () -> Unit
) {
    Column(
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Row(
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(
                imageVector = Icons.Rounded.Warning,
                contentDescription = null,
                tint = DuoRed,
                modifier = Modifier.size(18.dp)
            )
            Spacer(modifier = Modifier.width(6.dp))
            Text(
                text = "ZONA DE PELIGRO",
                fontSize = 14.sp,
                fontWeight = FontWeight.Black,
                color = DuoRed,
                letterSpacing = 0.5.sp
            )
        }

        DuoCard(
            modifier = Modifier.fillMaxWidth(),
            backgroundColor = DuoSurface,
            borderColor = DuoRed.copy(alpha = 0.4f)
        ) {
            Column(
                verticalArrangement = Arrangement.spacedBy(14.dp)
            ) {
                // Opción 1: Reiniciar Progreso
                Column {
                    Text(
                        text = "Reiniciar Progreso",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack
                    )
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(
                        text = "Limpia tus estadísticas, rachas y récords sin tocar las señas guardadas.",
                        fontSize = 12.sp,
                        color = DuoTextGray,
                        lineHeight = 16.sp
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    DuoButton(
                        text = "REINICIAR PROGRESO",
                        onClick = onResetProgressClick,
                        backgroundColor = DuoRed,
                        darkShadowColor = DuoRedDark,
                        height = 44.dp,
                        modifier = Modifier.fillMaxWidth()
                    )
                }

                HorizontalDivider(color = DuoBorder.copy(alpha = 0.6f), thickness = 1.dp)

                // Opción 2: Borrar Vocabulario
                Column {
                    Text(
                        text = "Borrar Vocabulario (Dataset)",
                        fontSize = 15.sp,
                        fontWeight = FontWeight.Black,
                        color = DuoTextBlack
                    )
                    Spacer(modifier = Modifier.height(2.dp))
                    Text(
                        text = "Elimina todas las muestras de señas entrenadas. Mantiene tus rachas.",
                        fontSize = 12.sp,
                        color = DuoTextGray,
                        lineHeight = 16.sp
                    )
                    Spacer(modifier = Modifier.height(8.dp))
                    DuoButton(
                        text = "BORRAR DATASET",
                        onClick = onClearDatasetClick,
                        backgroundColor = DuoRed,
                        darkShadowColor = DuoRedDark,
                        height = 44.dp,
                        modifier = Modifier.fillMaxWidth()
                    )
                }
            }
        }
    }
}

/**
 * Diálogo modal para editar el nombre de usuario.
 */
@Composable
private fun EditNameDialog(
    currentName: String,
    onNameChange: (String) -> Unit,
    onConfirm: () -> Unit,
    onDismiss: () -> Unit
) {
    Dialog(onDismissRequest = onDismiss) {
        DuoCard(
            modifier = Modifier
                .fillMaxWidth()
                .padding(horizontal = 8.dp),
            backgroundColor = DuoSurface,
            borderColor = DuoBorder,
            cornerRadius = 24.dp
        ) {
            Column(
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(8.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(
                    text = "EDITAR TU NOMBRE",
                    fontSize = 18.sp,
                    fontWeight = FontWeight.Black,
                    color = DuoTextBlack
                )

                Spacer(modifier = Modifier.height(14.dp))

                DuoTextField(
                    value = currentName,
                    onValueChange = onNameChange,
                    placeholder = "Escribe tu nombre...",
                    modifier = Modifier.fillMaxWidth()
                )

                Spacer(modifier = Modifier.height(20.dp))

                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    DuoButton(
                        text = "CANCELAR",
                        onClick = onDismiss,
                        backgroundColor = DuoGrayButton,
                        darkShadowColor = DuoGrayButtonDark,
                        textColor = DuoTextLight,
                        height = 46.dp,
                        modifier = Modifier.weight(1f)
                    )
                    DuoButton(
                        text = "GUARDAR",
                        onClick = onConfirm,
                        backgroundColor = DuoGreen,
                        darkShadowColor = DuoGreenDark,
                        height = 46.dp,
                        modifier = Modifier.weight(1f)
                    )
                }
            }
        }
    }
}
```

---

> *Documento enfocado exclusivamente en la interfaz de usuario (UI), sistema de diseño 3D Duolingo y experiencia visual del proyecto Traductor LSV.* 
