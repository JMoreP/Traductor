# PROYECTO TRADUCTOR LSV (Lengua de Señas Venezolana)

> **Descripción general**: Aplicación móvil nativa Android para el reconocimiento, práctica y traducción de la Lengua de Señas Venezolana (LSV) en tiempo real con diseño de interfaz gamificado inspirado en Duolingo y Clean Architecture / MVVM.
> Utiliza **CameraX**, **Google MediaPipe Hand Landmarker** (extracción espacial de 21 puntos clave tridimensionales), un clasificador inteligente híbrido con **KNN** (k=3) para señas estáticas (alfabeto dactilológico A-Z) y **Dynamic Time Warping (DTW)** con ventana temporal de 30 fotogramas para señas dinámicas (como **J** y **Z**).
> La persistencia local y offline se gestiona con **Room Database** y **PreferencesManager** (rachas, XP, gemas, vidas, logros e historial). La interfaz gráfica está construida enteramente en **Jetpack Compose** bajo el sistema de diseño táctil 3D de Duolingo con la mascota oficial del proyecto **"Manchiseñas"**.

---

## 1. Arquitectura y Stack Tecnológico
- **Lenguaje**: Kotlin 2.2+ (JVM 17 / Android 14+)
- **Patrón Arquitectónico**: Clean Architecture + MVVM (Model-View-ViewModel) con StateFlow y Unidirectional Data Flow (UDF)
- **UI Toolkit**: Jetpack Compose (Material 3 + Duolingo 3D Design System)
- **Navegación**: Jetpack Navigation Compose con rutas tipadas y barra flotante `ModernFloatingNavBar` / `DuoBottomNavigation`
- **Cámara**: AndroidX CameraX (análisis en tiempo real a 30 FPS en hilo secundario)
- **Visión Artificial**: Google MediaPipe Tasks Vision (`hand_landmarker.task` en `app/src/main/assets/`)
- **Motor de Inferencia Gestual**:
  - *Estático*: K-Nearest Neighbors (KNN, k=3) sobre vector normalizado e invariante a escala de 63 dimensiones (21 landmarks x {x, y, z}).
  - *Dinámico*: Dynamic Time Warping (DTW) sobre secuencias temporales para capturar trayectorias gestuales continuas (letras J, Z y palabras compuestas).
- **Persistencia de Datos**:
  - *Base de Datos Local*: **Room Database** (`TraductorDatabase.kt`) con 5 entidades (`SignSampleEntity`, `StreakEntity`, `AchievementEntity`, `GameSessionEntity`, `TranslationActivityEntity`) y 4 DAOs.
  - *Preferencias de Usuario*: `PreferencesManager` (gestión de XP, nivel, racha, vidas, gemas y estado de onboarding).
  - *Dataset Precargado*: `preloaded_dataset.json` con muestras canónicas de entrenamiento para funcionamiento 100% offline.
- **Módulos de Gamificación**:
  - **Traductor en Vivo**: Detección continua de señas con feedback en pantalla y construcción de palabras.
  - **Entrenador (Trainer)**: Práctica guiada con validación visual inmediata paso a paso.
  - **Grabador de Dataset (Recorder)**: Herramienta interna para captura de nuevas muestras estáticas y dinámicas.
  - **Juegos (Games Hub)**: Adivina la Seña (Guess), Memoria de Señas (Memory) y Velocidad Contrarreloj (Speed).
  - **Estadísticas y Perfil**: Visualización de precisión, racha semanal, historial y vitrina de logros desbloqueables.

---

## 2. Archivos Binarios y Assets del Proyecto
- `app/src/main/assets/hand_landmarker.task` (~7.5 MB): Modelo de MediaPipe para detección de 21 puntos clave de la mano.
- `app/src/main/assets/gesture_recognizer.task` (~8.0 MB): Modelo bundle de reconocimiento gestual de MediaPipe.
- `app/src/main/assets/preloaded_dataset.json`: Dataset canónico inicial con muestras vectoriales de la LSV para inferencia inmediata offline.
- `app/src/main/res/drawable/perrito_manchisenas.png`: Mascota oficial del proyecto (Manchiseñas).

---

## 3. Estructura de Directorios del Código Fuente

```text
TraductorLSV/
├── build.gradle.kts
├── settings.gradle.kts
├── gradle/libs.versions.toml
└── app/
    ├── build.gradle.kts
    └── src/main/
        ├── AndroidManifest.xml
        ├── assets/
        │   ├── hand_landmarker.task
        │   ├── gesture_recognizer.task
        │   └── preloaded_dataset.json
        ├── java/com/example/traductorlsv/
        │   ├── TraductorLSVApp.kt
        │   ├── MainActivity.kt
        │   ├── GestureClassifier.kt
        │   ├── GestureRecognizerHelper.kt
        │   ├── CameraPreview.kt
        │   ├── HandLandmarkOverlay.kt
        │   ├── core/
        │   │   ├── data/
        │   │   │   ├── local/
        │   │   │   │   ├── TraductorDatabase.kt
        │   │   │   │   ├── entities/ (SignSample, Streak, Achievement, GameSession, TranslationActivity)
        │   │   │   │   └── daos/ (SignSampleDao, StreakDao, AchievementDao, ActivityDao)
        │   │   │   ├── preferences/PreferencesManager.kt
        │   │   │   └── repository/DatasetRepository.kt
        │   │   ├── domain/usecase/ (StreakTracker.kt, AchievementsChecker.kt)
        │   │   └── vision/LandmarkNormalizer.kt
        │   ├── navigation/ (Routes.kt, BottomNavItem.kt, NavGraph.kt)
        │   └── ui/
        │       ├── theme/ (Color.kt, Theme.kt, Type.kt)
        │       ├── components/ (DuoComponents, DuoTopBar, DuoBottomNav, DuoDialog, DuoIllustration, ModernCard, etc.)
        │       └── screens/
        │           ├── splash/
        │           ├── onboarding/
        │           ├── home/
        │           ├── translator/
        │           ├── trainer/
        │           ├── recorder/
        │           ├── games/ (GamesHub, Guess, Memory, Speed)
        │           ├── stats/
        │           └── profile/
        └── res/values/ (strings.xml, colors.xml, themes.xml)
```

---

## 4. Código Fuente Completo del Proyecto

### 4.1 Configuración del Proyecto y Dependencias de Compilación
> Archivos maestros de Gradle y especificaciones de versiones del ecosistema Android.

#### Archivo: `build.gradle.kts`
```kotlin
// Top-level build file where you can add configuration options common to all sub-projects/modules.
plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.compose) apply false
    alias(libs.plugins.ksp) apply false
}
```

#### Archivo: `settings.gradle.kts`
```kotlin
pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\.android.*")
                includeGroupByRegex("com\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}
plugins {
    id("org.gradle.toolchains.foojay-resolver-convention") version "1.0.0"
}
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "TraductorLSV"
include(":app")
```

#### Archivo: `gradle/libs.versions.toml`
```toml
[versions]
agp = "9.3.1"
coreKtx = "1.10.1"
junit = "4.13.2"
junitVersion = "1.1.5"
espressoCore = "3.5.1"
lifecycleRuntimeKtx = "2.6.1"
activityCompose = "1.8.0"
kotlin = "2.2.10"
composeBom = "2026.02.01"
camerax = "1.3.1"
mediapipe = "0.10.9"
navigationCompose = "2.9.0"
lifecycleViewmodelCompose = "2.9.0"
datastore = "1.1.1"
ksp = "2.2.10-2.0.2"
room = "2.6.1"

[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "coreKtx" }
junit = { group = "junit", name = "junit", version.ref = "junit" }
androidx-junit = { group = "androidx.test.ext", name = "junit", version.ref = "junitVersion" }
androidx-espresso-core = { group = "androidx.test.espresso", name = "espresso-core", version.ref = "espressoCore" }
androidx-lifecycle-runtime-ktx = { group = "androidx.lifecycle", name = "lifecycle-runtime-ktx", version.ref = "lifecycleRuntimeKtx" }
androidx-lifecycle-viewmodel-compose = { group = "androidx.lifecycle", name = "lifecycle-viewmodel-compose", version.ref = "lifecycleViewmodelCompose" }
androidx-navigation-compose = { group = "androidx.navigation", name = "navigation-compose", version.ref = "navigationCompose" }
androidx-datastore-preferences = { group = "androidx.datastore", name = "datastore-preferences", version.ref = "datastore" }
androidx-activity-compose = { group = "androidx.activity", name = "activity-compose", version.ref = "activityCompose" }
androidx-compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "composeBom" }
androidx-compose-ui = { group = "androidx.compose.ui", name = "ui" }
androidx-compose-ui-graphics = { group = "androidx.compose.ui", name = "ui-graphics" }
androidx-compose-ui-tooling = { group = "androidx.compose.ui", name = "ui-tooling" }
androidx-compose-ui-tooling-preview = { group = "androidx.compose.ui", name = "ui-tooling-preview" }
androidx-compose-ui-test-manifest = { group = "androidx.compose.ui", name = "ui-test-manifest" }
androidx-compose-ui-test-junit4 = { group = "androidx.compose.ui", name = "ui-test-junit4" }
androidx-compose-material3 = { group = "androidx.compose.material3", name = "material3" }
androidx-compose-material-icons-extended = { group = "androidx.compose.material", name = "material-icons-extended" }
androidx-camera-core = { group = "androidx.camera", name = "camera-core", version.ref = "camerax" }
androidx-camera-camera2 = { group = "androidx.camera", name = "camera-camera2", version.ref = "camerax" }
androidx-camera-lifecycle = { group = "androidx.camera", name = "camera-lifecycle", version.ref = "camerax" }
androidx-camera-view = { group = "androidx.camera", name = "camera-view", version.ref = "camerax" }
mediapipe-tasks-vision = { group = "com.google.mediapipe", name = "tasks-vision", version.ref = "mediapipe" }
androidx-room-runtime = { group = "androidx.room", name = "room-runtime", version.ref = "room" }
androidx-room-ktx = { group = "androidx.room", name = "room-ktx", version.ref = "room" }
androidx-room-compiler = { group = "androidx.room", name = "room-compiler", version.ref = "room" }

[plugins]
android-application = { id = "com.android.application", version.ref = "agp" }
kotlin-compose = { id = "org.jetbrains.kotlin.plugin.compose", version.ref = "kotlin" }
ksp = { id = "com.google.devtools.ksp", version.ref = "ksp" }

```

#### Archivo: `app/build.gradle.kts`
```kotlin
plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.compose)
    alias(libs.plugins.ksp)
}

ksp {
    arg("room.generateKotlin", "true")
}

android {
    namespace = "com.example.traductorlsv"
    compileSdk {
        version = release(37)
    }

    defaultConfig {
        applicationId = "com.example.traductorlsv"
        minSdk = 24
        targetSdk = 37
        versionCode = 1
        versionName = "1.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
    }

    buildTypes {
        release {
            optimization {
                enable = false
            }
        }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_11
        targetCompatibility = JavaVersion.VERSION_11
    }
    buildFeatures {
        compose = true
    }
}

dependencies {
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.activity.compose)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.compose.material.icons.extended)
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.androidx.navigation.compose)
    implementation(libs.androidx.datastore.preferences)
    implementation(libs.androidx.camera.core)
    implementation(libs.androidx.camera.camera2)
    implementation(libs.androidx.camera.lifecycle)
    implementation(libs.androidx.camera.view)
    implementation(libs.mediapipe.tasks.vision)
    implementation(libs.androidx.room.runtime)
    implementation(libs.androidx.room.ktx)
    ksp(libs.androidx.room.compiler)
    testImplementation(libs.junit)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.compose.ui.test.junit4)
    androidTestImplementation(libs.androidx.espresso.core)
    androidTestImplementation(libs.androidx.junit)
    debugImplementation(libs.androidx.compose.ui.test.manifest)
    debugImplementation(libs.androidx.compose.ui.tooling)
}
```

#### Archivo: `app/src/main/AndroidManifest.xml`
```xml
<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android"
    xmlns:tools="http://schemas.android.com/tools">

    <uses-feature android:name="android.hardware.camera" />
    <uses-permission android:name="android.permission.CAMERA" />
    <application
        android:name=".TraductorLSVApp"
        android:allowBackup="true"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.TraductorLSV">
        <activity
            android:name=".MainActivity"
            android:exported="true"
            android:label="@string/app_name"
            android:theme="@style/Theme.TraductorLSV"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />

                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>
    </application>

</manifest>
```

### 4.2 Inicialización de la Aplicación y Actividad Principal
> Punto de entrada de la aplicación (`TraductorLSVApp`) y contenedor de Compose (`MainActivity`).

#### Archivo: `app/src/main/java/com/example/traductorlsv/TraductorLSVApp.kt`
```kotlin
package com.example.traductorlsv

import android.app.Application
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.repository.DatasetRepository
import com.example.traductorlsv.core.domain.usecase.StreakTracker
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

class TraductorLSVApp : Application() {

    lateinit var database: TraductorDatabase
        private set

    lateinit var datasetRepository: DatasetRepository
        private set

    override fun onCreate() {
        super.onCreate()
        database = TraductorDatabase.getInstance(this)
        datasetRepository = DatasetRepository.getInstance(this)

        // Verificar y actualizar racha diaria al iniciar la aplicación
        CoroutineScope(Dispatchers.IO).launch {
            StreakTracker(this@TraductorLSVApp).checkAndUpdateStreak()
        }
    }
}

```

#### Archivo: `app/src/main/java/com/example/traductorlsv/MainActivity.kt`
```kotlin
package com.example.traductorlsv

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.navigation.compose.rememberNavController
import com.example.traductorlsv.navigation.TraductorNavHost
import com.example.traductorlsv.ui.theme.TraductorLSVTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            TraductorLSVTheme {
                val navController = rememberNavController()
                TraductorNavHost(navController = navController)
            }
        }
    }
}
```

### 4.3 Enrutamiento y Navegación Centralizada
> Definición de rutas, destinos de la barra inferior y grafo de navegación en Jetpack Compose.

#### Archivo: `app/src/main/java/com/example/traductorlsv/navigation/Routes.kt`
```kotlin
package com.example.traductorlsv.navigation

/**
 * Definición centralizada de las rutas de navegación para la aplicación TraductorLSV.
 *
 * NOTA DE ARQUITECTURA:
 * En la FASE 1, [Route.Translator] se utiliza como destino inicial TEMPORAL
 * para asegurar que la app conserve su comportamiento inmediato mientras se añade
 * el soporte de navegación.
 *
 * Tras la implementación de la FASE 3, el destino inicial oficial pasará a ser
 * [Route.Home] (Dashboard principal de la app).
 */
sealed class Route(val route: String) {
    object Splash : Route("splash")
    object Onboarding : Route("onboarding")
    object Home : Route("home")
    object Translator : Route("translator") // Destino inicial temporal en Fase 1
    object Trainer : Route("trainer")       // Placeholder para Fase 5
    object Practice : Route("trainer")      // Alias para Práctica guiada (Fase 5)
    object Games : Route("games")           // Hub de Juegos (Fase 6)
    object Stats : Route("stats")           // Placeholder para Fase 10
    object Profile : Route("profile")       // Placeholder para Fase 10

    // Rutas de Minijuegos (Fase 6+)
    object GameGuess : Route("game_guess")
    object GameMemory : Route("game_memory")
    object GameSpeed : Route("game_speed")
    object GameChallenge : Route("game_challenge")

    // Herramienta Interna de Desarrollo (Fase 10.6)
    object Recorder : Route("recorder")
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/navigation/BottomNavItem.kt`
```kotlin
package com.example.traductorlsv.navigation

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BarChart
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.VideogameAsset
import androidx.compose.material.icons.outlined.BarChart
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material.icons.outlined.VideogameAsset
import androidx.compose.ui.graphics.vector.ImageVector

sealed class BottomNavItem(
    val route: String,
    val label: String,
    val icon: ImageVector,
    val iconFilled: ImageVector
) {
    object Home : BottomNavItem(Route.Home.route, "Inicio", Icons.Outlined.Home, Icons.Filled.Home)
    object Games : BottomNavItem(Route.Games.route, "Juegos", Icons.Outlined.VideogameAsset, Icons.Filled.VideogameAsset)
    object Stats : BottomNavItem(Route.Stats.route, "Stats", Icons.Outlined.BarChart, Icons.Filled.BarChart)
    object Profile : BottomNavItem(Route.Profile.route, "Perfil", Icons.Outlined.Person, Icons.Filled.Person)

    companion object {
        val all = listOf(Home, Games, Stats, Profile)
    }
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/navigation/NavGraph.kt`
```kotlin
package com.example.traductorlsv.navigation

import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.navigation.NavGraph.Companion.findStartDestination
import androidx.navigation.NavHostController
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import com.example.traductorlsv.ui.components.ModernFloatingNavBar
import com.example.traductorlsv.ui.screens.games.Game
import com.example.traductorlsv.ui.screens.games.GamePlaceholderScreen
import com.example.traductorlsv.ui.screens.games.GamesScreen
import com.example.traductorlsv.ui.screens.games.guess.GuessGameScreen
import com.example.traductorlsv.ui.screens.games.memory.MemoryGameScreen
import com.example.traductorlsv.ui.screens.games.speed.SpeedGameScreen
import com.example.traductorlsv.ui.screens.home.HomeScreen
import com.example.traductorlsv.ui.screens.onboarding.OnboardingScreen
import com.example.traductorlsv.ui.screens.profile.ProfileScreen
import com.example.traductorlsv.ui.screens.recorder.DatasetRecorderScreen
import com.example.traductorlsv.ui.screens.splash.SplashScreen
import com.example.traductorlsv.ui.screens.stats.StatsScreen
import com.example.traductorlsv.ui.screens.trainer.TrainerScreen
import com.example.traductorlsv.ui.screens.translator.TranslatorScreen

@Composable
fun TraductorNavHost(
    navController: NavHostController,
    modifier: Modifier = Modifier
) {
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route

    // Rutas principales donde la barra de navegación flotante DEBE mostrarse
    val bottomBarRoutes = remember {
        setOf(
            Route.Home.route,
            Route.Games.route,
            Route.Stats.route,
            Route.Profile.route,
            Route.GameGuess.route,
            Route.GameMemory.route,
            Route.GameSpeed.route,
            Route.GameChallenge.route
        )
    }
    val showBottomBar = currentRoute in bottomBarRoutes

    Box(
        modifier = modifier.fillMaxSize()
    ) {
        NavHost(
            navController = navController,
            startDestination = Route.Splash.route,
            modifier = Modifier.fillMaxSize()
        ) {
            // Flujo Inicial
            composable(Route.Splash.route) {
                SplashScreen(
                    onNavigate = { targetRoute ->
                        navController.navigate(targetRoute) {
                            popUpTo(Route.Splash.route) { inclusive = true }
                        }
                    }
                )
            }

            composable(Route.Onboarding.route) {
                OnboardingScreen(
                    onFinished = {
                        navController.navigate(Route.Home.route) {
                            popUpTo(Route.Onboarding.route) { inclusive = true }
                        }
                    }
                )
            }

            // Pantallas Principales (con BottomBar)
            composable(Route.Home.route) {
                HomeScreen(
                    onNavigateToTranslator = {
                        navController.navigate(Route.Translator.route)
                    },
                    onNavigateToTrainer = {
                        navController.navigate(Route.Trainer.route)
                    },
                    onNavigateToGames = {
                        navController.navigate(Route.Games.route)
                    },
                    onNavigateToStats = {
                        navController.navigate(Route.Stats.route)
                    }
                )
            }

            composable(Route.Games.route) {
                GamesScreen(
                    onNavigateToGame = { gameRoute ->
                        navController.navigate(gameRoute)
                    },
                    onNavigateToTrainer = {
                        navController.navigate(Route.Trainer.route)
                    }
                )
            }

            composable(Route.GameGuess.route) {
                GuessGameScreen(
                    onNavigateBack = {
                        navController.popBackStack()
                    },
                    onNavigateToTrainer = {
                        navController.navigate(Route.Trainer.route)
                    }
                )
            }

            composable(Route.GameMemory.route) {
                MemoryGameScreen(
                    onNavigateBack = {
                        navController.popBackStack()
                    },
                    onNavigateToTrainer = {
                        navController.navigate(Route.Trainer.route)
                    }
                )
            }

            composable(Route.GameSpeed.route) {
                SpeedGameScreen(
                    onNavigateBack = {
                        navController.popBackStack()
                    },
                    onNavigateToTrainer = {
                        navController.navigate(Route.Trainer.route)
                    }
                )
            }

            composable(Route.GameChallenge.route) {
                GamePlaceholderScreen(
                    game = Game.Challenge,
                    onNavigateBack = {
                        navController.popBackStack()
                    }
                )
            }

            composable(Route.Stats.route) {
                StatsScreen()
            }

            composable(Route.Profile.route) {
                ProfileScreen(
                    onNavigateToRecorder = {
                        navController.navigate(Route.Recorder.route)
                    }
                )
            }

            // Módulos Especializados (sin BottomBar)
            composable(Route.Translator.route) {
                TranslatorScreen(
                    onNavigateBack = {
                        navController.popBackStack()
                    }
                )
            }

            composable(Route.Trainer.route) {
                TrainerScreen(
                    onNavigateBack = {
                        navController.popBackStack()
                    }
                )
            }

            // Herramienta Interna de Desarrollo (sin BottomBar)
            composable(Route.Recorder.route) {
                DatasetRecorderScreen(
                    onNavigateBack = {
                        navController.popBackStack()
                    }
                )
            }
        }

        // Barra de Navegación Flotante con Cuna Neumórfica
        if (showBottomBar) {
            val selectedBottomRoute = when (currentRoute) {
                Route.GameGuess.route,
                Route.GameMemory.route,
                Route.GameSpeed.route,
                Route.GameChallenge.route -> Route.Games.route
                else -> currentRoute
            }
            ModernFloatingNavBar(
                currentRoute = selectedBottomRoute,
                onNavigate = { route ->
                    navController.navigate(route) {
                        popUpTo(navController.graph.findStartDestination().id) {
                            saveState = true
                        }
                        launchSingleTop = true
                        restoreState = true
                    }
                },
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth()
            )
        }
    }
}
```

### 4.4 Capa de Datos Local (Room Database, Entidades y DAOs)
> Persistencia de muestras de señas, rachas de estudio, logros obtenidos y métricas de juego.

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/TraductorDatabase.kt`
```kotlin
package com.example.traductorlsv.core.data.local

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.sqlite.db.SupportSQLiteDatabase
import com.example.traductorlsv.core.data.local.daos.AchievementDao
import com.example.traductorlsv.core.data.local.daos.ActivityDao
import com.example.traductorlsv.core.data.local.daos.SignSampleDao
import com.example.traductorlsv.core.data.local.daos.StreakDao
import com.example.traductorlsv.core.data.local.entities.*
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch

import androidx.room.migration.Migration

/**
 * Base de datos principal de Room para persistencia estructurada de la app TraductorLSV.
 */
@Database(
    entities = [
        SignSampleEntity::class,
        GameSessionEntity::class,
        TranslationActivityEntity::class,
        StreakEntity::class,
        AchievementEntity::class
    ],
    version = 2,
    exportSchema = false
)
abstract class TraductorDatabase : RoomDatabase() {

    abstract fun signSampleDao(): SignSampleDao
    abstract fun activityDao(): ActivityDao
    abstract fun streakDao(): StreakDao
    abstract fun achievementDao(): AchievementDao

    companion object {
        @Volatile
        private var instance: TraductorDatabase? = null

        val MIGRATION_1_2 = object : Migration(1, 2) {
            override fun migrate(db: SupportSQLiteDatabase) {
                db.execSQL("ALTER TABLE sign_samples ADD COLUMN source TEXT NOT NULL DEFAULT 'USER'")
            }
        }

        fun getInstance(context: Context): TraductorDatabase {
            return instance ?: synchronized(this) {
                instance ?: Room.databaseBuilder(
                    context.applicationContext,
                    TraductorDatabase::class.java,
                    "traductor_lsv.db"
                )
                .addMigrations(MIGRATION_1_2)
                .addCallback(object : Callback() {
                    override fun onCreate(db: SupportSQLiteDatabase) {
                        super.onCreate(db)
                        // Sembrar logros iniciales
                        CoroutineScope(Dispatchers.IO).launch {
                            getInstance(context).achievementDao().insertAll(INITIAL_ACHIEVEMENTS)
                        }
                    }
                })
                .fallbackToDestructiveMigration()
                .build()
                .also { instance = it }
            }
        }

        val INITIAL_ACHIEVEMENTS = listOf(
            AchievementEntity(
                id = "FIRST_SIGN",
                title = "Primer Paso",
                description = "Entrena tu primera seña en el vocabulario personal.",
                iconName = "School"
            ),
            AchievementEntity(
                id = "FIRST_GAME",
                title = "Jugador Novato",
                description = "Completa tu primera partida de cualquier minijuego.",
                iconName = "SportsEsports"
            ),
            AchievementEntity(
                id = "STREAK_3",
                title = "En Llamas",
                description = "Mantén una racha de práctica de 3 días consecutivos.",
                iconName = "LocalFireDepartment"
            ),
            AchievementEntity(
                id = "SPEED_DEMON",
                title = "Velocidad Pura",
                description = "Acierta 10 o más señas en el juego de Velocidad.",
                iconName = "Bolt"
            ),
            AchievementEntity(
                id = "MEMORY_MASTER",
                title = "Mente Brillante",
                description = "Alcanza el Nivel 5 en el juego de Memoria.",
                iconName = "Psychology"
            )
        )
    }
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/entities/SignSampleEntity.kt`
```kotlin
package com.example.traductorlsv.core.data.local.entities

import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Entidad de Room para persistir las muestras de señas entrenadas (reemplazo de dtw_dataset.json).
 */
@Entity(tableName = "sign_samples")
data class SignSampleEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val label: String,
    val sequenceJson: String,
    val source: String = SOURCE_USER, // "BUILTIN" o "USER"
    val createdAt: Long = System.currentTimeMillis()
) {
    companion object {
        const val SOURCE_BUILTIN = "BUILTIN"
        const val SOURCE_USER = "USER"
    }
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/entities/StreakEntity.kt`
```kotlin
package com.example.traductorlsv.core.data.local.entities

import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Entidad de Room para persistir la racha de días consecutivos de uso.
 */
@Entity(tableName = "user_streak")
data class StreakEntity(
    @PrimaryKey val id: Int = 1, // Registro único (Singleton en base de datos)
    val currentStreak: Int = 1,
    val bestStreak: Int = 1,
    val lastActiveDate: String = "" // Formato ISO "YYYY-MM-DD"
)
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/entities/AchievementEntity.kt`
```kotlin
package com.example.traductorlsv.core.data.local.entities

import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Entidad de Room para registrar los logros desbloqueados por el usuario.
 */
@Entity(tableName = "achievements")
data class AchievementEntity(
    @PrimaryKey val id: String,
    val title: String,
    val description: String,
    val iconName: String,
    val unlockedAt: Long? = null
)
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/entities/GameSessionEntity.kt`
```kotlin
package com.example.traductorlsv.core.data.local.entities

import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Entidad de Room para registrar cada sesión de juego completada.
 */
@Entity(tableName = "game_sessions")
data class GameSessionEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val gameType: String, // "GUESS", "MEMORY", "SPEED", "CHALLENGE"
    val score: Int,
    val maxPossibleScore: Int,
    val accuracy: Float,
    val timestamp: Long = System.currentTimeMillis()
)
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/entities/TranslationActivityEntity.kt`
```kotlin
package com.example.traductorlsv.core.data.local.entities

import androidx.room.Entity
import androidx.room.PrimaryKey

/**
 * Entidad de Room para registrar señas reconocidas y traducidas en tiempo real.
 */
@Entity(tableName = "translation_activities")
data class TranslationActivityEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val label: String,
    val timestamp: Long = System.currentTimeMillis()
)
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/daos/SignSampleDao.kt`
```kotlin
package com.example.traductorlsv.core.data.local.daos

import androidx.room.*
import com.example.traductorlsv.core.data.local.entities.SignSampleEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface SignSampleDao {
    @Query("SELECT * FROM sign_samples ORDER BY id ASC")
    suspend fun getAll(): List<SignSampleEntity>

    @Query("SELECT * FROM sign_samples ORDER BY id ASC")
    fun getAllFlow(): Flow<List<SignSampleEntity>>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insert(sample: SignSampleEntity): Long

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun insertAll(samples: List<SignSampleEntity>): List<Long>

    @Query("DELETE FROM sign_samples WHERE label = :label")
    suspend fun deleteByLabel(label: String): Int

    @Query("DELETE FROM sign_samples")
    suspend fun deleteAll(): Int

    @Query("SELECT COUNT(*) FROM sign_samples")
    suspend fun getCount(): Int

    @Query("SELECT COUNT(*) FROM sign_samples")
    fun getCountFlow(): Flow<Int>

    @Query("SELECT COUNT(DISTINCT label) FROM sign_samples")
    fun getDistinctSignsCountFlow(): Flow<Int>

    @Query("SELECT COUNT(DISTINCT label) FROM sign_samples")
    suspend fun getDistinctSignsCount(): Int

    @Query("SELECT COUNT(*) FROM sign_samples WHERE source = 'BUILTIN'")
    suspend fun getBuiltinCount(): Int

    @Query("SELECT COUNT(*) FROM sign_samples WHERE source = 'USER'")
    suspend fun getUserCount(): Int

    @Query("SELECT * FROM sign_samples WHERE source = :source ORDER BY id ASC")
    suspend fun getBySource(source: String): List<SignSampleEntity>

    @Query("SELECT * FROM sign_samples WHERE source = :source ORDER BY id ASC")
    fun getBySourceFlow(source: String): Flow<List<SignSampleEntity>>

    @Query("DELETE FROM sign_samples WHERE source = 'USER'")
    suspend fun deleteUserSamples(): Int

    @Query("DELETE FROM sign_samples WHERE label = :label AND source = 'USER'")
    suspend fun deleteUserLabel(label: String): Int
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/daos/StreakDao.kt`
```kotlin
package com.example.traductorlsv.core.data.local.daos

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import com.example.traductorlsv.core.data.local.entities.StreakEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface StreakDao {
    @Query("SELECT * FROM user_streak WHERE id = 1")
    suspend fun getStreak(): StreakEntity?

    @Query("SELECT * FROM user_streak WHERE id = 1")
    fun getStreakFlow(): Flow<StreakEntity?>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertStreak(streak: StreakEntity): Long

    @Query("DELETE FROM user_streak")
    suspend fun resetStreak(): Int
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/daos/AchievementDao.kt`
```kotlin
package com.example.traductorlsv.core.data.local.daos

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Update
import com.example.traductorlsv.core.data.local.entities.AchievementEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface AchievementDao {
    @Query("SELECT * FROM achievements ORDER BY id ASC")
    fun getAllAchievements(): Flow<List<AchievementEntity>>

    @Query("SELECT * FROM achievements WHERE unlockedAt IS NOT NULL")
    fun getUnlockedAchievements(): Flow<List<AchievementEntity>>

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun insertAll(achievements: List<AchievementEntity>): List<Long>

    @Update
    suspend fun updateAchievement(achievement: AchievementEntity): Int

    @Query("UPDATE achievements SET unlockedAt = :timestamp WHERE id = :id AND unlockedAt IS NULL")
    suspend fun unlock(id: String, timestamp: Long = System.currentTimeMillis()): Int

    @Query("UPDATE achievements SET unlockedAt = NULL")
    suspend fun resetAchievements(): Int
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/local/daos/ActivityDao.kt`
```kotlin
package com.example.traductorlsv.core.data.local.daos

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.Query
import com.example.traductorlsv.core.data.local.entities.GameSessionEntity
import com.example.traductorlsv.core.data.local.entities.TranslationActivityEntity
import kotlinx.coroutines.flow.Flow

@Dao
interface ActivityDao {

    // Sesiones de Juego
    @Insert
    suspend fun insertGameSession(session: GameSessionEntity): Long

    @Query("SELECT * FROM game_sessions ORDER BY timestamp DESC")
    fun getAllGameSessions(): Flow<List<GameSessionEntity>>

    @Query("SELECT COUNT(*) FROM game_sessions")
    fun getTotalGameSessionsCount(): Flow<Int>

    // Actividades de Traducción
    @Insert
    suspend fun insertTranslation(translation: TranslationActivityEntity): Long

    @Query("SELECT * FROM translation_activities ORDER BY timestamp DESC")
    fun getAllTranslations(): Flow<List<TranslationActivityEntity>>

    @Query("SELECT COUNT(*) FROM translation_activities WHERE timestamp >= :sinceTimestamp")
    fun getTranslationsCountSince(sinceTimestamp: Long): Flow<Int>

    @Query("SELECT COUNT(*) FROM translation_activities")
    fun getTotalTranslationsCount(): Flow<Int>

    @Query("DELETE FROM game_sessions")
    suspend fun deleteAllGameSessions(): Int

    @Query("DELETE FROM translation_activities")
    suspend fun deleteAllTranslations(): Int

    @Query("SELECT * FROM game_sessions WHERE timestamp >= :sinceTimestamp")
    fun getGameSessionsSinceFlow(sinceTimestamp: Long): Flow<List<GameSessionEntity>>

    @Query("SELECT * FROM translation_activities WHERE timestamp >= :sinceTimestamp")
    fun getTranslationsSinceFlow(sinceTimestamp: Long): Flow<List<TranslationActivityEntity>>
}
```

### 4.5 Capa de Preferencias y Repositorios
> Gestión de estado del usuario (onboarding, vidas, rachas) y repositorio central de muestras del dataset.

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/preferences/PreferencesManager.kt`
```kotlin
package com.example.traductorlsv.core.data.preferences

import android.content.Context
import androidx.datastore.core.DataStore
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.map

val Context.dataStore: DataStore<Preferences> by preferencesDataStore(name = "user_preferences")

/**
 * Gestor de preferencias de usuario persistidas con Jetpack DataStore Preferences.
 */
class PreferencesManager(private val context: Context) {

    companion object {
        private val KEY_HAS_SEEN_ONBOARDING = booleanPreferencesKey("has_seen_onboarding")
        private val KEY_BEST_SCORE_GUESS = intPreferencesKey("best_score_guess")
        private val KEY_BEST_SCORE_MEMORY = intPreferencesKey("best_score_memory")
        private val KEY_BEST_SCORE_SPEED = intPreferencesKey("best_score_speed")
        private val KEY_USER_NAME = androidx.datastore.preferences.core.stringPreferencesKey("user_name")
        private val KEY_SOUND_ENABLED = booleanPreferencesKey("sound_enabled")
        private val KEY_VIBRATION_ENABLED = booleanPreferencesKey("vibration_enabled")
    }

    /**
     * Flujo reactivo que indica si el usuario ya ha completado o saltado el onboarding.
     */
    val hasSeenOnboarding: Flow<Boolean> = context.dataStore.data.map { preferences ->
        preferences[KEY_HAS_SEEN_ONBOARDING] ?: false
    }

    /**
     * Guarda el estado de visualización del onboarding.
     */
    suspend fun setHasSeenOnboarding(completed: Boolean = true) {
        context.dataStore.edit { preferences ->
            preferences[KEY_HAS_SEEN_ONBOARDING] = completed
        }
    }

    val bestScoreGuess: Flow<Int> = context.dataStore.data.map { preferences ->
        preferences[KEY_BEST_SCORE_GUESS] ?: 0
    }

    val bestScoreMemory: Flow<Int> = context.dataStore.data.map { preferences ->
        preferences[KEY_BEST_SCORE_MEMORY] ?: 0
    }

    val bestScoreSpeed: Flow<Int> = context.dataStore.data.map { preferences ->
        preferences[KEY_BEST_SCORE_SPEED] ?: 0
    }

    suspend fun saveBestScoreGuess(score: Int): Boolean {
        var isNewRecord = false
        context.dataStore.edit { preferences ->
            val current = preferences[KEY_BEST_SCORE_GUESS] ?: 0
            if (score > current) {
                preferences[KEY_BEST_SCORE_GUESS] = score
                isNewRecord = true
            }
        }
        return isNewRecord
    }

    suspend fun saveBestScoreMemory(level: Int): Boolean {
        var isNewRecord = false
        context.dataStore.edit { preferences ->
            val current = preferences[KEY_BEST_SCORE_MEMORY] ?: 0
            if (level > current) {
                preferences[KEY_BEST_SCORE_MEMORY] = level
                isNewRecord = true
            }
        }
        return isNewRecord
    }

    suspend fun saveBestScoreSpeed(score: Int): Boolean {
        var isNewRecord = false
        context.dataStore.edit { preferences ->
            val current = preferences[KEY_BEST_SCORE_SPEED] ?: 0
            if (score > current) {
                preferences[KEY_BEST_SCORE_SPEED] = score
                isNewRecord = true
            }
        }
        return isNewRecord
    }

    val userName: Flow<String> = context.dataStore.data.map { preferences ->
        preferences[KEY_USER_NAME] ?: "Estudiante LSV"
    }

    val soundEnabled: Flow<Boolean> = context.dataStore.data.map { preferences ->
        preferences[KEY_SOUND_ENABLED] ?: true
    }

    val vibrationEnabled: Flow<Boolean> = context.dataStore.data.map { preferences ->
        preferences[KEY_VIBRATION_ENABLED] ?: true
    }

    suspend fun setUserName(name: String) {
        context.dataStore.edit { preferences ->
            preferences[KEY_USER_NAME] = name
        }
    }

    suspend fun setSoundEnabled(enabled: Boolean) {
        context.dataStore.edit { preferences ->
            preferences[KEY_SOUND_ENABLED] = enabled
        }
    }

    suspend fun setVibrationEnabled(enabled: Boolean) {
        context.dataStore.edit { preferences ->
            preferences[KEY_VIBRATION_ENABLED] = enabled
        }
    }

    suspend fun resetBestScores() {
        context.dataStore.edit { preferences ->
            preferences[KEY_BEST_SCORE_GUESS] = 0
            preferences[KEY_BEST_SCORE_MEMORY] = 0
            preferences[KEY_BEST_SCORE_SPEED] = 0
        }
    }
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/data/repository/DatasetRepository.kt`
```kotlin
package com.example.traductorlsv.core.data.repository

import android.content.Context
import com.example.traductorlsv.GestureClassifier
import com.example.traductorlsv.core.domain.usecase.AchievementsChecker
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.launch

/**
 * Repositorio Singleton que centraliza el acceso al modelo GestureClassifier y
 * sincroniza el estado del dataset de señas entre el Traductor y el Entrenador.
 */
class DatasetRepository private constructor(
    private val context: Context,
    private val classifier: GestureClassifier
) {

    data class SignInfo(val label: String, val sampleCount: Int)

    private val achievementsChecker = AchievementsChecker(context)

    private val _signs = MutableStateFlow<List<SignInfo>>(emptyList())
    val signs: StateFlow<List<SignInfo>> = _signs.asStateFlow()

    private val _totalSamples = MutableStateFlow(0)
    val totalSamples: StateFlow<Int> = _totalSamples.asStateFlow()

    init {
        refresh()
    }

    private fun refresh() {
        _signs.value = classifier.getSignsWithCount()
            .map { SignInfo(it.first, it.second) }
        _totalSamples.value = classifier.getDatasetSize()
    }

    @Synchronized
    fun addSample(label: String, sequence: List<List<NormalizedLandmark>>) {
        classifier.addSampleSequence(label, sequence)
        refresh()
        CoroutineScope(Dispatchers.IO).launch {
            achievementsChecker.checkAfterSignAdded()
        }
    }

    @Synchronized
    fun deleteLabel(label: String): Int {
        val deleted = classifier.deleteLabel(label)
        refresh()
        return deleted
    }

    @Synchronized
    fun clearDataset() {
        classifier.clearDataset()
        refresh()
    }

    fun classifySequence(seq: List<List<NormalizedLandmark>>, k: Int = 3): String {
        return classifier.classifySequence(seq, k)
    }

    fun getDatasetSize(): Int = classifier.getDatasetSize()

    companion object {
        @Volatile
        private var instance: DatasetRepository? = null

        fun getInstance(context: Context): DatasetRepository {
            return instance ?: synchronized(this) {
                instance ?: DatasetRepository(
                    context.applicationContext,
                    GestureClassifier(context.applicationContext)
                ).also { instance = it }
            }
        }
    }
}
```

### 4.6 Capa de Dominio (Casos de Uso de Gamificación)
> Lógica de negocio para el seguimiento de rachas diarias y comprobación de logros automáticos.

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/domain/usecase/StreakTracker.kt`
```kotlin
package com.example.traductorlsv.core.domain.usecase

import android.content.Context
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.local.entities.StreakEntity
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import java.text.SimpleDateFormat
import java.util.*
import kotlin.math.max

/**
 * Caso de uso para calcular y actualizar la racha de días consecutivos del usuario.
 */
class StreakTracker(context: Context) {

    private val streakDao = TraductorDatabase.getInstance(context).streakDao()
    private val dateFormat = SimpleDateFormat("yyyy-MM-dd", Locale.US)

    suspend fun checkAndUpdateStreak(): StreakEntity = withContext(Dispatchers.IO) {
        val today = dateFormat.format(Date())
        val yesterdayCalendar = Calendar.getInstance().apply {
            add(Calendar.DAY_OF_YEAR, -1)
        }
        val yesterday = dateFormat.format(yesterdayCalendar.time)

        val currentStreakEntity = streakDao.getStreak() ?: StreakEntity(
            id = 1,
            currentStreak = 1,
            bestStreak = 1,
            lastActiveDate = today
        )

        val updated = when (currentStreakEntity.lastActiveDate) {
            today -> {
                // Ya se registró actividad hoy, mantener
                currentStreakEntity
            }
            yesterday -> {
                // Activo ayer: incrementar racha
                val newCurrent = currentStreakEntity.currentStreak + 1
                val newBest = max(currentStreakEntity.bestStreak, newCurrent)
                currentStreakEntity.copy(
                    currentStreak = newCurrent,
                    bestStreak = newBest,
                    lastActiveDate = today
                )
            }
            else -> {
                // Se rompió la racha o es primera vez: reiniciar a 1
                val newBest = max(currentStreakEntity.bestStreak, 1)
                currentStreakEntity.copy(
                    currentStreak = 1,
                    bestStreak = newBest,
                    lastActiveDate = today
                )
            }
        }

        streakDao.upsertStreak(updated)
        updated
    }
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/domain/usecase/AchievementsChecker.kt`
```kotlin
package com.example.traductorlsv.core.domain.usecase

import android.content.Context
import com.example.traductorlsv.core.data.local.TraductorDatabase
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

/**
 * Caso de uso para verificar y desbloquear logros en Room.
 */
class AchievementsChecker(context: Context) {

    private val db = TraductorDatabase.getInstance(context)
    private val achievementDao = db.achievementDao()
    private val streakDao = db.streakDao()
    private val sampleDao = db.signSampleDao()

    suspend fun checkAfterSignAdded() = withContext(Dispatchers.IO) {
        val count = sampleDao.getCount()
        if (count >= 1) {
            achievementDao.unlock("FIRST_SIGN")
        }
    }

    suspend fun checkAfterGamePlayed(gameType: String, score: Int) = withContext(Dispatchers.IO) {
        achievementDao.unlock("FIRST_GAME")

        when (gameType) {
            "SPEED" -> {
                if (score >= 10) {
                    achievementDao.unlock("SPEED_DEMON")
                }
            }
            "MEMORY" -> {
                if (score >= 5) {
                    achievementDao.unlock("MEMORY_MASTER")
                }
            }
        }

        val streak = streakDao.getStreak()
        if (streak != null && streak.currentStreak >= 3) {
            achievementDao.unlock("STREAK_3")
        }
    }
}
```

### 4.7 Motor de Visión Artificial, Inferencia y Cámara
> Normalización espacial de landmarks, clasificador híbrido KNN/DTW, helper de MediaPipe, visor de CameraX y overlay gráfico.

#### Archivo: `app/src/main/java/com/example/traductorlsv/core/vision/LandmarkNormalizer.kt`
```kotlin
package com.example.traductorlsv.core.vision

import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import kotlin.math.pow
import kotlin.math.sqrt

/**
 * Normaliza los 21 puntos clave (landmarks) de la mano generados por MediaPipe.
 * Produce vectores de 63 características (x, y, z para cada uno de los 21 puntos)
 * con invarianza a traslación (la muñeca es 0,0,0) y a escala (distancia muñeca - MCP del dedo medio).
 */
object LandmarkNormalizer {

    fun normalizeLandmarks(landmarks: List<NormalizedLandmark>): FloatArray? {
        if (landmarks.size != 21) return null

        val features = FloatArray(63)

        val wristX = landmarks[0].x()
        val wristY = landmarks[0].y()
        val wristZ = landmarks[0].z()

        for (i in landmarks.indices) {
            features[i * 3] = landmarks[i].x() - wristX
            features[i * 3 + 1] = landmarks[i].y() - wristY
            features[i * 3 + 2] = landmarks[i].z() - wristZ
        }

        val scale = sqrt(
            features[9 * 3].pow(2) +
            features[9 * 3 + 1].pow(2) +
            features[9 * 3 + 2].pow(2)
        )

        if (scale < 0.00001f) return features

        for (i in features.indices) {
            features[i] /= scale
        }

        return features
    }
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/GestureClassifier.kt`
```kotlin
package com.example.traductorlsv

import android.content.Context
import android.util.Log
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.local.entities.SignSampleEntity
import com.example.traductorlsv.core.vision.LandmarkNormalizer
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.runBlocking
import org.json.JSONArray
import java.io.File
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.sqrt

// Ahora almacenamos una SECUENCIA de fotogramas, no solo uno, junto con su origen (BUILTIN o USER).
data class GestureSample(
    val label: String,
    val sequence: List<FloatArray>,
    val source: String = SignSampleEntity.SOURCE_USER
)

class GestureClassifier(private val context: Context) {
    private val dataset = mutableListOf<GestureSample>()
    private val datasetFile = File(context.filesDir, "dtw_dataset.json")
    private val datasetBackupFile = File(context.filesDir, "dtw_dataset.json.bak")
    private val signSampleDao = TraductorDatabase.getInstance(context).signSampleDao()

    init {
        loadDataset()
    }

    /**
     * Normaliza los 21 puntos de la mano para un solo fotograma delegando en LandmarkNormalizer.
     * Invariante a traslación (la muñeca es 0,0,0) y a escala.
     */
    private fun normalizeLandmarks(landmarks: List<NormalizedLandmark>): FloatArray? {
        return LandmarkNormalizer.normalizeLandmarks(landmarks)
    }

    /**
     * Guarda una nueva seña en el dataset (Modo Entrenamiento).
     * Mantiene la caché en memoria y la persiste en Room de forma asíncrona.
     */
    fun addSampleSequence(
        label: String, 
        sequence: List<List<NormalizedLandmark>>,
        source: String = SignSampleEntity.SOURCE_USER
    ) {
        val normalizedSeq = sequence.mapNotNull { normalizeLandmarks(it) }
        if (normalizedSeq.isEmpty()) return
        
        dataset.add(GestureSample(label, normalizedSeq, source))
        val sequenceJson = serializeSequence(normalizedSeq)

        CoroutineScope(Dispatchers.IO).launch {
            signSampleDao.insert(
                SignSampleEntity(
                    label = label,
                    sequenceJson = sequenceJson,
                    source = source
                )
            )
        }
    }

    /**
     * Clasifica el historial de movimientos recientes usando DTW (Dynamic Time Warping)
     */
    fun classifySequence(sequence: List<List<NormalizedLandmark>>, k: Int = 3): String {
        if (dataset.isEmpty()) return "Sin datos"
        
        val normalizedSeq = sequence.mapNotNull { normalizeLandmarks(it) }
        if (normalizedSeq.isEmpty()) return "Error"

        // Calculamos la distancia DTW entre esta secuencia y todas las del dataset
        val distances = dataset.map { sample ->
            val dist = calculateDTWDistance(normalizedSeq, sample.sequence)
            Pair(sample.label, dist)
        }

        val nearestNeighbors = distances.sortedBy { it.second }.take(k)
        val votes = nearestNeighbors.groupingBy { it.first }.eachCount()
        
        val closestDist = nearestNeighbors.first().second
        
        // Umbral de confianza. Ajustable si es muy sensible o muy rígido.
        if (closestDist > 0.9f) { 
            return "..." 
        }

        return votes.maxByOrNull { it.value }?.key ?: "..."
    }

    /**
     * Algoritmo DTW: Encuentra la similitud entre dos secuencias de video,
     * incluso si se grabaron a diferentes velocidades.
     */
    private fun calculateDTWDistance(seq1: List<FloatArray>, seq2: List<FloatArray>): Float {
        val n = seq1.size
        val m = seq2.size
        
        if (n == 0 || m == 0) return Float.MAX_VALUE
        
        val dtw = Array(n + 1) { FloatArray(m + 1) { Float.MAX_VALUE } }
        dtw[0][0] = 0f

        for (i in 1..n) {
            for (j in 1..m) {
                val cost = calculateFrameDistance(seq1[i - 1], seq2[j - 1])
                dtw[i][j] = cost + min(
                    dtw[i - 1][j],       // Inserción
                    min(dtw[i][j - 1],   // Eliminación
                        dtw[i - 1][j - 1] // Coincidencia
                    )
                )
            }
        }
        
        // Normalizamos por la longitud para ser justos con gestos largos vs cortos
        return dtw[n][m] / (n + m)
    }

    // Distancia Euclidiana entre dos fotogramas estáticos
    private fun calculateFrameDistance(f1: FloatArray, f2: FloatArray): Float {
        var sum = 0f
        for (i in f1.indices) {
            val diff = f1[i] - f2[i]
            sum += diff * diff
        }
        return sqrt(sum)
    }

    private fun serializeSequence(sequence: List<FloatArray>): String {
        val jsonArray = JSONArray()
        for (frame in sequence) {
            val frameArray = JSONArray()
            for (f in frame) {
                frameArray.put(f.toDouble())
            }
            jsonArray.put(frameArray)
        }
        return jsonArray.toString()
    }

    private fun deserializeSequence(jsonString: String): List<FloatArray> {
        val jsonArray = JSONArray(jsonString)
        val sequence = ArrayList<FloatArray>(jsonArray.length())
        for (j in 0 until jsonArray.length()) {
            val frameArray = jsonArray.getJSONArray(j)
            val frame = FloatArray(frameArray.length())
            for (k in 0 until frameArray.length()) {
                frame[k] = frameArray.getDouble(k).toFloat()
            }
            sequence.add(frame)
        }
        return sequence
    }

    private fun loadDataset() {
        try {
            runBlocking(Dispatchers.IO) {
                // 1. Migración legacy si existe dtw_dataset.json y Room está completamente vacío
                if (datasetFile.exists() && signSampleDao.getCount() == 0) {
                    migrateJsonToRoom()
                }

                // 2. Importar señas predeterminadas (BUILTIN) desde assets si aún no existen
                importPreloadedDatasetIfNeeded()

                // 3. Cargar todas las muestras (BUILTIN + USER) a la caché en memoria para clasificación a 60 FPS
                val dbSamples = signSampleDao.getAll()
                dataset.clear()
                for (entity in dbSamples) {
                    try {
                        val seq = deserializeSequence(entity.sequenceJson)
                        dataset.add(GestureSample(entity.label, seq, entity.source))
                    } catch (e: Exception) {
                        Log.w("KNN_DTW", "Error deserializando muestra de seña ID ${entity.id} (${entity.label})", e)
                    }
                }
                val builtinCount = dataset.count { it.source == SignSampleEntity.SOURCE_BUILTIN }
                val userCount = dataset.count { it.source == SignSampleEntity.SOURCE_USER }
                Log.d("KNN_DTW", "Dataset cargado en memoria: ${dataset.size} secuencias ($builtinCount BUILTIN, $userCount USER)")
            }
        } catch (e: Exception) {
            Log.e("KNN_DTW", "Error inicializando dataset desde Room", e)
        }
    }

    /**
     * Importa automáticamente las señas BUILTIN desde assets/preloaded_dataset.json.
     * Operación idempotente y tolerante a fallos: no crashea si el archivo no existe, está vacío o corrupto.
     */
    private suspend fun importPreloadedDatasetIfNeeded() {
        try {
            val builtinCount = signSampleDao.getBuiltinCount()
            if (builtinCount > 0) {
                Log.d("KNN_DTW", "Dataset BUILTIN ya existe en Room ($builtinCount muestras). Omitiendo importación.")
                return
            }

            val assetManager = context.assets
            val fileName = "preloaded_dataset.json"

            val assetsList = assetManager.list("") ?: emptyArray()
            if (!assetsList.contains(fileName)) {
                Log.w("KNN_DTW", "No se encontró el archivo $fileName en assets.")
                return
            }

            val jsonString = assetManager.open(fileName).bufferedReader().use { it.readText() }
            if (jsonString.isBlank()) {
                Log.w("KNN_DTW", "El archivo $fileName en assets está vacío.")
                return
            }

            val jsonArray = JSONArray(jsonString)
            if (jsonArray.length() == 0) {
                Log.d("KNN_DTW", "El archivo $fileName en assets contiene un array vacío [].")
                return
            }

            val entitiesToInsert = mutableListOf<SignSampleEntity>()

            for (i in 0 until jsonArray.length()) {
                val jsonObj = jsonArray.optJSONObject(i) ?: continue
                val label = jsonObj.optString("label", "").trim()
                if (label.isEmpty()) continue

                val sequenceJson = when {
                    jsonObj.has("sequenceJson") -> {
                        jsonObj.getString("sequenceJson")
                    }
                    jsonObj.has("sequence") -> {
                        val sequenceArray = jsonObj.getJSONArray("sequence")
                        val sequence = mutableListOf<FloatArray>()
                        for (j in 0 until sequenceArray.length()) {
                            val frameArray = sequenceArray.getJSONArray(j)
                            val frame = FloatArray(frameArray.length())
                            for (k in 0 until frameArray.length()) {
                                frame[k] = frameArray.getDouble(k).toFloat()
                            }
                            sequence.add(frame)
                        }
                        serializeSequence(sequence)
                    }
                    else -> null
                }

                if (sequenceJson != null && sequenceJson.isNotBlank()) {
                    entitiesToInsert.add(
                        SignSampleEntity(
                            label = label,
                            sequenceJson = sequenceJson,
                            source = SignSampleEntity.SOURCE_BUILTIN
                        )
                    )
                }
            }

            if (entitiesToInsert.isNotEmpty()) {
                signSampleDao.insertAll(entitiesToInsert)
                Log.i("KNN_DTW", "Se importaron exitosamente ${entitiesToInsert.size} muestras BUILTIN a Room desde $fileName.")
            } else {
                Log.w("KNN_DTW", "No se encontraron muestras válidas para importar en $fileName.")
            }
        } catch (e: Exception) {
            Log.w("KNN_DTW", "Error durante la importación de preloaded_dataset.json (tolerante a fallos)", e)
        }
    }

    private suspend fun migrateJsonToRoom() {
        try {
            val jsonString = datasetFile.readText()
            val jsonArray = JSONArray(jsonString)
            dataset.clear()
            val entitiesToInsert = mutableListOf<SignSampleEntity>()

            for (i in 0 until jsonArray.length()) {
                val jsonObj = jsonArray.getJSONObject(i)
                val label = jsonObj.getString("label")
                val sequenceArray = jsonObj.getJSONArray("sequence")

                val sequence = mutableListOf<FloatArray>()
                for (j in 0 until sequenceArray.length()) {
                    val frameArray = sequenceArray.getJSONArray(j)
                    val frame = FloatArray(frameArray.length())
                    for (k in 0 until frameArray.length()) {
                        frame[k] = frameArray.getDouble(k).toFloat()
                    }
                    sequence.add(frame)
                }

                dataset.add(GestureSample(label, sequence, SignSampleEntity.SOURCE_USER))
                entitiesToInsert.add(
                    SignSampleEntity(
                        label = label,
                        sequenceJson = serializeSequence(sequence),
                        source = SignSampleEntity.SOURCE_USER
                    )
                )
            }

            if (entitiesToInsert.isNotEmpty()) {
                signSampleDao.insertAll(entitiesToInsert)
                Log.d("KNN_DTW", "Migradas ${entitiesToInsert.size} secuencias de JSON a Room como USER")
            }

            // Realizar backup de seguridad del archivo JSON y eliminar el original
            datasetFile.copyTo(datasetBackupFile, overwrite = true)
            datasetFile.delete()
            Log.d("KNN_DTW", "dtw_dataset.json respaldado a dtw_dataset.json.bak")
        } catch (e: Exception) {
            Log.e("KNN_DTW", "Error migrando JSON a Room", e)
        }
    }

    fun getDatasetSize(): Int = dataset.size
    fun getBuiltinCount(): Int = dataset.count { it.source == SignSampleEntity.SOURCE_BUILTIN }
    fun getUserCount(): Int = dataset.count { it.source == SignSampleEntity.SOURCE_USER }
    
    fun clearDataset() {
        dataset.clear()
        CoroutineScope(Dispatchers.IO).launch {
            signSampleDao.deleteAll()
        }
        if (datasetFile.exists()) {
            datasetFile.delete()
        }
    }

    fun deleteLabel(label: String): Int {
        val initialSize = dataset.size
        dataset.removeAll { it.label == label }
        val deletedCount = initialSize - dataset.size
        if (deletedCount > 0) {
            CoroutineScope(Dispatchers.IO).launch {
                signSampleDao.deleteByLabel(label)
            }
        }
        return deletedCount
    }

    /**
     * Retorna la lista de etiquetas únicas registradas junto con su conteo de muestras (combinando BUILTIN y USER).
     */
    fun getSignsWithCount(): List<Pair<String, Int>> {
        return dataset.groupingBy { it.label }
            .eachCount()
            .toList()
            .sortedBy { it.first }
    }

    /**
     * Retorna las señas BUILTIN únicas con su conteo.
     */
    fun getBuiltinSignsWithCount(): List<Pair<String, Int>> {
        return dataset.filter { it.source == SignSampleEntity.SOURCE_BUILTIN }
            .groupingBy { it.label }
            .eachCount()
            .toList()
            .sortedBy { it.first }
    }

    /**
     * Retorna las señas entrenadas por el usuario (USER) con su conteo.
     */
    fun getUserSignsWithCount(): List<Pair<String, Int>> {
        return dataset.filter { it.source == SignSampleEntity.SOURCE_USER }
            .groupingBy { it.label }
            .eachCount()
            .toList()
            .sortedBy { it.first }
    }
}

```

#### Archivo: `app/src/main/java/com/example/traductorlsv/GestureRecognizerHelper.kt`
```kotlin
package com.example.traductorlsv

import android.content.Context
import android.util.Log
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.core.BaseOptions
import com.google.mediapipe.tasks.vision.core.RunningMode
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizer
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult

class GestureRecognizerHelper(
    val context: Context,
    val onResults: (result: GestureRecognizerResult, imageHeight: Int, imageWidth: Int) -> Unit
) {
    private var gestureRecognizer: GestureRecognizer? = null
    
    init {
        setupGestureRecognizer()
    }

    private fun setupGestureRecognizer() {
        val baseOptions = BaseOptions.builder()
            .setModelAssetPath("gesture_recognizer.task")
            .build()

        val options = GestureRecognizer.GestureRecognizerOptions.builder()
            .setBaseOptions(baseOptions)
            .setRunningMode(RunningMode.LIVE_STREAM)
            .setNumHands(1)
            .setResultListener { result, image ->
                onResults(result, image.height, image.width)
            }
            .setErrorListener { error ->
                Log.e("GestureRecognizerHelper", "Error in GestureRecognizer: ${error.message}")
            }
            .build()

        try {
            gestureRecognizer = GestureRecognizer.createFromOptions(context, options)
        } catch (e: Exception) {
            Log.e("GestureRecognizerHelper", "GestureRecognizer failed to initialize", e)
        }
    }

    fun recognizeAsync(mpImage: MPImage, timestampMs: Long, rotationDegrees: Int = 0) {
        val options = com.google.mediapipe.tasks.vision.core.ImageProcessingOptions.builder()
            .setRotationDegrees(rotationDegrees)
            .build()
        gestureRecognizer?.recognizeAsync(mpImage, options, timestampMs)
    }

    fun clear() {
        gestureRecognizer?.close()
        gestureRecognizer = null
    }
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/CameraPreview.kt`
```kotlin
package com.example.traductorlsv

import android.util.Log
import androidx.camera.core.CameraSelector
import androidx.camera.core.ImageAnalysis
import androidx.camera.core.Preview
import androidx.camera.lifecycle.ProcessCameraProvider
import androidx.camera.view.PreviewView
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.remember
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.ContextCompat
import java.util.concurrent.Executors

@Composable
fun CameraPreview(
    modifier: Modifier = Modifier,
    analyzer: ImageAnalysis.Analyzer? = null
) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current

    val previewView = remember { PreviewView(context) }
    
    // Ejecutor en segundo plano para procesar imágenes sin bloquear la UI
    val backgroundExecutor = remember { Executors.newSingleThreadExecutor() }

    AndroidView(
        factory = {
            val cameraProviderFuture = ProcessCameraProvider.getInstance(context)

            cameraProviderFuture.addListener({
                val cameraProvider = cameraProviderFuture.get()

                val preview = Preview.Builder().build().also {
                    it.setSurfaceProvider(previewView.surfaceProvider)
                }

                // Configurar cámara frontal por defecto
                val cameraSelector = CameraSelector.DEFAULT_FRONT_CAMERA
                
                val useCases = mutableListOf<androidx.camera.core.UseCase>(preview)
                
                // Si tenemos un analizador (MediaPipe), lo agregamos
                if (analyzer != null) {
                    val imageAnalysis = ImageAnalysis.Builder()
                        .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                        .setOutputImageFormat(ImageAnalysis.OUTPUT_IMAGE_FORMAT_RGBA_8888)
                        .build()
                        .also {
                            it.setAnalyzer(backgroundExecutor, analyzer)
                        }
                    useCases.add(imageAnalysis)
                }

                try {
                    cameraProvider.unbindAll()
                    cameraProvider.bindToLifecycle(
                        lifecycleOwner,
                        cameraSelector,
                        *useCases.toTypedArray()
                    )
                } catch (exc: Exception) {
                    Log.e("CameraPreview", "Error al inicializar cámara", exc)
                }
            }, ContextCompat.getMainExecutor(context))

            previewView
        },
        modifier = modifier.fillMaxSize()
    )
}
```

#### Archivo: `app/src/main/java/com/example/traductorlsv/HandLandmarkOverlay.kt`
```kotlin
package com.example.traductorlsv

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult

@Composable
fun HandLandmarkOverlay(
    result: GestureRecognizerResult?,
    imageWidth: Int,
    imageHeight: Int,
    modifier: Modifier = Modifier
) {
    Canvas(modifier = modifier.fillMaxSize()) {
        if (result == null || result.landmarks().isEmpty() || imageWidth == 0 || imageHeight == 0) return@Canvas

        // Calculamos las escalas para simular el comportamiento de FILL_CENTER
        val scaleFactor = maxOf(size.width / imageWidth, size.height / imageHeight)
        val scaledWidth = imageWidth * scaleFactor
        val scaledHeight = imageHeight * scaleFactor
        
        // Offset para centrar la imagen escalada (igual que hace la vista previa)
        val offsetX = (size.width - scaledWidth) / 2
        val offsetY = (size.height - scaledHeight) / 2

        for (handLandmarks in result.landmarks()) {
            drawConnections(handLandmarks, scaledWidth, scaledHeight, offsetX, offsetY)

            for (landmark in handLandmarks) {
                // Ya no necesitamos restar 1.0f - x porque el bitmap ya vendrá espejado
                val cx = landmark.x() * scaledWidth + offsetX
                val cy = landmark.y() * scaledHeight + offsetY

                drawCircle(color = Color.Green, radius = 8f, center = Offset(cx, cy))
            }
        }
    }
}

private fun androidx.compose.ui.graphics.drawscope.DrawScope.drawConnections(
    landmarks: List<NormalizedLandmark>,
    scaledWidth: Float,
    scaledHeight: Float,
    offsetX: Float,
    offsetY: Float
) {
    val connections = com.google.mediapipe.tasks.vision.handlandmarker.HandLandmarker.HAND_CONNECTIONS

    for (connection in connections) {
        val start = landmarks[connection.start()]
        val end = landmarks[connection.end()]

        val startX = start.x() * scaledWidth + offsetX
        val startY = start.y() * scaledHeight + offsetY

        val endX = end.x() * scaledWidth + offsetX
        val endY = end.y() * scaledHeight + offsetY

        drawLine(
            color = Color.Red,
            start = Offset(startX, startY),
            end = Offset(endX, endY),
            strokeWidth = 4f,
            cap = StrokeCap.Round
        )
    }
}
```

### 4.8 Sistema de Diseño Visual Duolingo (Theme y Typography)
> Paleta cromática con bordes 3D, tipografía DIN Next Rounded y configuración de temas claro/oscuro.

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/theme/Color.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/theme/Theme.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/theme/Type.kt`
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

### 4.9 Componentes de UI Reutilizables
> Botones 3D táctiles (DuoButton), tarjetas elevadas (DuoCard), chips, barras superiores, modales e ilustraciones de Manchiseñas.

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/components/DuoComponents.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/components/DuoTopBar.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/components/DuoBottomNavigation.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/components/DuoDialog.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/components/DuoIllustration.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/components/ModernCard.kt`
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

#### Archivo: `app/src/main/java/com/example/traductorlsv/ui/components/ModernFloatingNavBar.kt`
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

### 4.10 Pantallas y Modelos de Vista (UI Screens & ViewModels)
> Vistas completas de la aplicación bajo el patrón arquitectónico Model-View-ViewModel (MVVM).

#### Splash y Onboarding

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/splash/SplashScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/splash/SplashViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.splash

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.core.data.preferences.PreferencesManager
import com.example.traductorlsv.navigation.Route
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.asSharedFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch

sealed class SplashNavigationEvent {
    data class NavigateTo(val route: String) : SplashNavigationEvent()
}

class SplashViewModel(application: Application) : AndroidViewModel(application) {

    private val preferencesManager = PreferencesManager(application.applicationContext)

    private val _navigationEvent = MutableSharedFlow<SplashNavigationEvent>()
    val navigationEvent = _navigationEvent.asSharedFlow()

    init {
        decideNextDestination()
    }

    private fun decideNextDestination() {
        viewModelScope.launch {
            val startTime = System.currentTimeMillis()
            val hasSeenOnboarding = preferencesManager.hasSeenOnboarding.first()

            // Asegura que la pantalla de splash dure al menos 1000 ms para evitar parpadeos visuales
            val elapsedTime = System.currentTimeMillis() - startTime
            val remainingDelay = (1000L - elapsedTime).coerceAtLeast(800L)
            delay(remainingDelay)

            val destination = if (hasSeenOnboarding) {
                Route.Home.route
            } else {
                Route.Onboarding.route
            }
            _navigationEvent.emit(SplashNavigationEvent.NavigateTo(destination))
        }
    }
}
```

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/onboarding/OnboardingScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/onboarding/OnboardingViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.onboarding

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.core.data.preferences.PreferencesManager
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.flow.asSharedFlow
import kotlinx.coroutines.launch

sealed class OnboardingEvent {
    object NavigateToHome : OnboardingEvent()
}

class OnboardingViewModel(application: Application) : AndroidViewModel(application) {

    private val preferencesManager = PreferencesManager(application.applicationContext)

    private val _events = MutableSharedFlow<OnboardingEvent>()
    val events = _events.asSharedFlow()

    fun completeOnboarding() {
        viewModelScope.launch {
            preferencesManager.setHasSeenOnboarding(true)
            _events.emit(OnboardingEvent.NavigateToHome)
        }
    }
}
```

#### Inicio y Dashboard Principal (Home)

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/home/HomeScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/home/HomeViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.home

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.domain.usecase.StreakTracker
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import java.util.Calendar

data class HomeUiState(
    val streakDays: Int = 1,
    val todayProgress: Int = 0,
    val dailyGoal: Int = 5
)

class HomeViewModel(application: Application) : AndroidViewModel(application) {

    private val db = TraductorDatabase.getInstance(application)
    private val streakDao = db.streakDao()
    private val activityDao = db.activityDao()
    private val streakTracker = StreakTracker(application)

    private val _uiState = MutableStateFlow(HomeUiState())
    val uiState: StateFlow<HomeUiState> = _uiState.asStateFlow()

    init {
        // Verificar y actualizar racha diaria al entrar a Home
        viewModelScope.launch {
            streakTracker.checkAndUpdateStreak()
        }

        // Observar racha en tiempo real
        viewModelScope.launch {
            streakDao.getStreakFlow().collect { streak ->
                if (streak != null) {
                    _uiState.update { it.copy(streakDays = streak.currentStreak) }
                }
            }
        }

        // Observar progreso de señas traducidas hoy
        viewModelScope.launch {
            val startOfDay = getStartOfDayTimestamp()
            activityDao.getTranslationsCountSince(startOfDay).collect { count ->
                _uiState.update { it.copy(todayProgress = count) }
            }
        }
    }

    private fun getStartOfDayTimestamp(): Long {
        val calendar = Calendar.getInstance().apply {
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        return calendar.timeInMillis
    }
}
```

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/home/HomeComponents.kt`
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

#### Traductor de Señas en Tiempo Real

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/translator/TranslatorScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/translator/TranslatorViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.translator

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.GestureRecognizerHelper
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.local.entities.TranslationActivityEntity
import com.example.traductorlsv.core.data.repository.DatasetRepository
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class TranslatorUiState(
    val hasCameraPermission: Boolean = false,
    val translatedText: String = "Esperando seña...",
    val datasetSize: Int = 0,
    val gestureResult: GestureRecognizerResult? = null,
    val imageWidth: Int = 1,
    val imageHeight: Int = 1
)

class TranslatorViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = DatasetRepository.getInstance(application)
    private val activityDao = TraductorDatabase.getInstance(application).activityDao()
    private val _uiState = MutableStateFlow(TranslatorUiState(datasetSize = repository.getDatasetSize()))
    val uiState: StateFlow<TranslatorUiState> = _uiState.asStateFlow()

    private var gestureHelper: GestureRecognizerHelper? = null
    private val rollingBuffer = mutableListOf<List<NormalizedLandmark>>()
    private var lastRecordedLabel = ""
    private var lastRecordedTime = 0L

    init {
        // Observar en tiempo real cambios en el dataset producidos por el Entrenador
        viewModelScope.launch {
            repository.totalSamples.collect { count ->
                _uiState.update { it.copy(datasetSize = count) }
            }
        }

        // Inicializar GestureRecognizerHelper para inferencia continua LIVE_STREAM
        gestureHelper = GestureRecognizerHelper(application) { result, height, width ->
            onFrameProcessed(result, height, width)
        }
    }

    private fun onFrameProcessed(
        result: GestureRecognizerResult,
        height: Int,
        width: Int
    ) {
        val handLandmarks = result.landmarks().firstOrNull()
        _uiState.update {
            it.copy(
                gestureResult = result,
                imageHeight = height,
                imageWidth = width
            )
        }

        // MODO TRADUCCIÓN CONTINUA: Clasificación con ventana deslizante DTW
        if (handLandmarks != null) {
            rollingBuffer.add(handLandmarks)
            if (rollingBuffer.size > 30) {
                rollingBuffer.removeAt(0)
            }
            if (rollingBuffer.size >= 15) {
                val label = repository.classifySequence(rollingBuffer.toList(), k = 3)
                _uiState.update { it.copy(translatedText = label) }

                // Registrar actividad de traducción con debounce
                if (label != "..." && label != "Sin datos" && label != "Error") {
                    val now = System.currentTimeMillis()
                    if (label != lastRecordedLabel || (now - lastRecordedTime) > 2000L) {
                        lastRecordedLabel = label
                        lastRecordedTime = now
                        viewModelScope.launch {
                            activityDao.insertTranslation(TranslationActivityEntity(label = label, timestamp = now))
                        }
                    }
                }
            }
        } else {
            rollingBuffer.clear()
            _uiState.update { it.copy(translatedText = "...") }
        }
    }

    fun recognizeFrame(mpImage: MPImage, timestampMs: Long) {
        gestureHelper?.recognizeAsync(mpImage, timestampMs, 0)
    }

    fun setCameraPermission(granted: Boolean) {
        _uiState.update { it.copy(hasCameraPermission = granted) }
    }

    override fun onCleared() {
        gestureHelper?.clear()
        gestureHelper = null
        super.onCleared()
    }
}
```

#### Entrenador Guiado de Señas (Trainer)

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/trainer/TrainerScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/trainer/TrainerViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.trainer

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.GestureRecognizerHelper
import com.example.traductorlsv.core.data.repository.DatasetRepository
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class TrainerUiState(
    val signs: List<DatasetRepository.SignInfo> = emptyList(),
    val totalSamples: Int = 0,
    val hasCameraPermission: Boolean = false,
    val isRecordingModeActive: Boolean = false,
    val currentLabel: String = "",
    val isRecording: Boolean = false,
    val recordingProgress: Float = 0f,
    val feedbackMessage: String = "",
    val gestureResult: GestureRecognizerResult? = null,
    val imageWidth: Int = 1,
    val imageHeight: Int = 1,
    val signToDelete: String? = null
)

class TrainerViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = DatasetRepository.getInstance(application)
    private val _uiState = MutableStateFlow(
        TrainerUiState(
            signs = repository.signs.value,
            totalSamples = repository.totalSamples.value
        )
    )
    val uiState: StateFlow<TrainerUiState> = _uiState.asStateFlow()

    private var gestureHelper: GestureRecognizerHelper? = null
    private val recordingBuffer = mutableListOf<List<NormalizedLandmark>>()
    private var feedbackDismissJob: Job? = null

    init {
        viewModelScope.launch {
            repository.signs.collect { signList ->
                _uiState.update { it.copy(signs = signList) }
            }
        }
        viewModelScope.launch {
            repository.totalSamples.collect { total ->
                _uiState.update { it.copy(totalSamples = total) }
            }
        }

        gestureHelper = GestureRecognizerHelper(application) { result, height, width ->
            onFrameProcessed(result, height, width)
        }
    }

    private fun onFrameProcessed(
        result: GestureRecognizerResult,
        height: Int,
        width: Int
    ) {
        val handLandmarks = result.landmarks().firstOrNull()
        _uiState.update {
            it.copy(
                gestureResult = result,
                imageHeight = height,
                imageWidth = width
            )
        }

        if (_uiState.value.isRecording) {
            if (handLandmarks != null) {
                recordingBuffer.add(handLandmarks)
            }

            val progress = recordingBuffer.size / 30f
            _uiState.update { it.copy(recordingProgress = progress.coerceIn(0f, 1f)) }

            // Guardar al llegar a 30 fotogramas (1 segundo continuo)
            if (recordingBuffer.size >= 30) {
                val label = _uiState.value.currentLabel
                repository.addSample(label, recordingBuffer.toList())
                recordingBuffer.clear()
                _uiState.update {
                    it.copy(
                        isRecording = false,
                        recordingProgress = 0f,
                        feedbackMessage = "¡Muestra de '$label' guardada con éxito!"
                    )
                }
                scheduleFeedbackDismiss()
            }
        }
    }

    fun recognizeFrame(mpImage: MPImage, timestampMs: Long) {
        gestureHelper?.recognizeAsync(mpImage, timestampMs, 0)
    }

    fun setCameraPermission(granted: Boolean) {
        _uiState.update { it.copy(hasCameraPermission = granted) }
    }

    fun openRecorder(label: String = "") {
        _uiState.update {
            it.copy(
                isRecordingModeActive = true,
                currentLabel = label.uppercase(),
                feedbackMessage = "",
                recordingProgress = 0f,
                isRecording = false
            )
        }
    }

    fun closeRecorder() {
        recordingBuffer.clear()
        _uiState.update {
            it.copy(
                isRecordingModeActive = false,
                isRecording = false,
                recordingProgress = 0f,
                feedbackMessage = ""
            )
        }
    }

    fun setCurrentLabel(label: String) {
        _uiState.update { it.copy(currentLabel = label.uppercase()) }
    }

    fun startRecording() {
        val label = _uiState.value.currentLabel
        if (label.isNotBlank()) {
            recordingBuffer.clear()
            _uiState.update {
                it.copy(
                    isRecording = true,
                    recordingProgress = 0f,
                    feedbackMessage = "Grabando... ¡Mueve tu mano!"
                )
            }
        } else {
            setFeedbackWithAutoDismiss("Escribe el nombre de la seña primero")
        }
    }

    fun requestDeleteSign(label: String) {
        _uiState.update { it.copy(signToDelete = label) }
    }

    fun cancelDelete() {
        _uiState.update { it.copy(signToDelete = null) }
    }

    fun confirmDelete() {
        val label = _uiState.value.signToDelete ?: return
        val count = repository.deleteLabel(label)
        _uiState.update {
            it.copy(
                signToDelete = null,
                feedbackMessage = "Se eliminaron $count muestras de '$label'"
            )
        }
        scheduleFeedbackDismiss()
    }

    private fun setFeedbackWithAutoDismiss(message: String) {
        _uiState.update { it.copy(feedbackMessage = message) }
        scheduleFeedbackDismiss()
    }

    private fun scheduleFeedbackDismiss() {
        feedbackDismissJob?.cancel()
        feedbackDismissJob = viewModelScope.launch {
            delay(3000)
            _uiState.update {
                if (!it.isRecording) it.copy(feedbackMessage = "") else it
            }
        }
    }

    override fun onCleared() {
        feedbackDismissJob?.cancel()
        gestureHelper?.clear()
        gestureHelper = null
        super.onCleared()
    }
}
```

#### Grabador de Muestras del Dataset (Dataset Recorder)

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/recorder/DatasetRecorderScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/recorder/DatasetRecorderViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.recorder

import android.app.Application
import android.util.Log
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.GestureRecognizerHelper
import com.example.traductorlsv.core.vision.LandmarkNormalizer
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

/**
 * ViewModel para la herramienta interna de desarrollo encargada de grabar
 * las muestras del dataset oficial pre-grabado (BUILTIN) para el alfabeto LSV.
 */
class DatasetRecorderViewModel(application: Application) : AndroidViewModel(application) {

    data class LetterSpec(
        val letter: String,
        val isDynamic: Boolean,
        val targetSamples: Int = targetFor(letter, isDynamic)
    )

    companion object {
        const val DEFAULT_SAMPLES_PER_STATIC = 15
        const val DEFAULT_SAMPLES_PER_DYNAMIC = 12
        const val DYNAMIC_FRAMES_TARGET = 30
        val DYNAMIC_LETTERS = setOf("J", "Z")

        val ALPHABET_LETTERS = listOf(
            "A", "B", "C", "D", "E", "F", "G", "H", "I", "J",
            "K", "L", "M", "N", "Ñ", "O", "P", "Q", "R", "S",
            "T", "U", "V", "W", "X", "Y", "Z"
        )

        // Override por letra (opcional)
        val SAMPLES_OVERRIDE: Map<String, Int> = mapOf()

        fun targetFor(letter: String, isDynamic: Boolean): Int =
            SAMPLES_OVERRIDE[letter]
                ?: if (isDynamic) DEFAULT_SAMPLES_PER_DYNAMIC
                else DEFAULT_SAMPLES_PER_STATIC

        val TOTAL_DATASET_TARGET: Int = ALPHABET_LETTERS.sumOf { letter ->
            targetFor(letter, letter in DYNAMIC_LETTERS)
        }

        val allLetters: List<LetterSpec> = ALPHABET_LETTERS.map { letter ->
            val isDyn = letter in DYNAMIC_LETTERS
            LetterSpec(letter = letter, isDynamic = isDyn, targetSamples = targetFor(letter, isDyn))
        }

        @Deprecated("Usar DEFAULT_SAMPLES_PER_STATIC o targetFor")
        const val SAMPLES_TARGET = DEFAULT_SAMPLES_PER_STATIC
    }

    val allLetters: List<LetterSpec>
        get() = Companion.allLetters

    data class RecorderUiState(
        val currentLetterIndex: Int = 0,
        val samplesPerLetter: Map<String, List<List<FloatArray>>> = emptyMap(),
        val isCapturing: Boolean = false,
        val captureProgress: Float = 0f,
        val gestureResult: GestureRecognizerResult? = null,
        val imageWidth: Int = 1,
        val imageHeight: Int = 1,
        val hasHandDetected: Boolean = false,
        val exportPath: String? = null,
        val exportSuccessDialogVisible: Boolean = false,
        val feedbackMessage: String? = null,
        val errorMessage: String? = null,
        val hasCameraPermission: Boolean = false
    ) {
        val currentLetterSpec: LetterSpec
            get() = allLetters.getOrElse(currentLetterIndex) {
                val isDyn = "A" in DYNAMIC_LETTERS
                LetterSpec("A", isDyn, targetFor("A", isDyn))
            }

        val currentLetterSamples: List<List<FloatArray>>
            get() = samplesPerLetter[currentLetterSpec.letter] ?: emptyList()

        val isCurrentLetterComplete: Boolean
            get() = currentLetterSamples.size >= currentLetterSpec.targetSamples

        val totalSamplesRecorded: Int
            get() = samplesPerLetter.values.sumOf { it.size }

        val isDatasetFullyComplete: Boolean
            get() = allLetters.all { spec ->
                (samplesPerLetter[spec.letter]?.size ?: 0) >= spec.targetSamples
            }
    }

    private val _uiState = MutableStateFlow(RecorderUiState())
    val uiState: StateFlow<RecorderUiState> = _uiState.asStateFlow()

    private var gestureHelper: GestureRecognizerHelper? = null
    private val dynamicFramesBuffer = mutableListOf<List<NormalizedLandmark>>()
    private var latestLandmarks: List<NormalizedLandmark>? = null
    private var feedbackDismissJob: Job? = null

    init {
        gestureHelper = GestureRecognizerHelper(application) { result, height, width ->
            onFrameProcessed(result, height, width)
        }
    }

    fun setCameraPermission(granted: Boolean) {
        _uiState.update { it.copy(hasCameraPermission = granted) }
    }

    fun recognizeFrame(image: MPImage, timestampMs: Long) {
        gestureHelper?.recognizeAsync(image, timestampMs, 0)
    }

    private fun onFrameProcessed(
        result: GestureRecognizerResult,
        height: Int,
        width: Int
    ) {
        val landmarks = result.landmarks().firstOrNull()
        latestLandmarks = landmarks
        val hasHand = landmarks != null

        _uiState.update {
            it.copy(
                gestureResult = result,
                imageHeight = height,
                imageWidth = width,
                hasHandDetected = hasHand
            )
        }

        // Si estamos capturando una seña dinámica de forma continua
        if (_uiState.value.isCapturing && _uiState.value.currentLetterSpec.isDynamic) {
            if (landmarks != null) {
                dynamicFramesBuffer.add(landmarks)
            }

            val progress = dynamicFramesBuffer.size / DYNAMIC_FRAMES_TARGET.toFloat()
            _uiState.update { it.copy(captureProgress = progress.coerceIn(0f, 1f)) }

            if (dynamicFramesBuffer.size >= DYNAMIC_FRAMES_TARGET) {
                finishDynamicCapture()
            }
        }
    }

    /**
     * Inicia o ejecuta la captura de una muestra para la letra actual.
     */
    fun captureSample() {
        val state = _uiState.value
        val spec = state.currentLetterSpec

        if (state.currentLetterSamples.size >= spec.targetSamples) {
            showFeedback("Ya completaste las ${spec.targetSamples} muestras para '${spec.letter}'")
            return
        }

        if (spec.isDynamic) {
            if (state.isCapturing) return
            dynamicFramesBuffer.clear()
            _uiState.update {
                it.copy(
                    isCapturing = true,
                    captureProgress = 0f,
                    errorMessage = null
                )
            }
            showFeedback("Grabando movimiento de '${spec.letter}'...")
        } else {
            // Captura estática: se toma el fotograma actual inmediatamente
            val landmarks = latestLandmarks
            if (landmarks == null) {
                _uiState.update {
                    it.copy(errorMessage = "Mano no detectada. Coloca la mano frente a la cámara.")
                }
                return
            }

            val normalizedFrame = LandmarkNormalizer.normalizeLandmarks(landmarks)
            if (normalizedFrame == null) {
                _uiState.update {
                    it.copy(errorMessage = "Error al normalizar landmarks.")
                }
                return
            }

            // Una muestra estática consiste en una secuencia con un único fotograma normalizado
            val sequence = listOf(normalizedFrame)
            addSequenceToCurrentLetter(spec.letter, sequence)
        }
    }

    private fun finishDynamicCapture() {
        val spec = _uiState.value.currentLetterSpec
        val normalizedSequence = dynamicFramesBuffer.mapNotNull {
            LandmarkNormalizer.normalizeLandmarks(it)
        }
        dynamicFramesBuffer.clear()

        if (normalizedSequence.size >= 15) { // Al menos la mitad de fotogramas válidos
            addSequenceToCurrentLetter(spec.letter, normalizedSequence)
        } else {
            _uiState.update {
                it.copy(
                    isCapturing = false,
                    captureProgress = 0f,
                    errorMessage = "Movimiento incompleto. Asegúrate de mantener la mano visible durante la captura."
                )
            }
        }
    }

    private fun addSequenceToCurrentLetter(letter: String, sequence: List<FloatArray>) {
        val currentSamples = _uiState.value.samplesPerLetter[letter] ?: emptyList()
        val updated = currentSamples + listOf(sequence)
        val target = targetFor(letter, letter in DYNAMIC_LETTERS)
        _uiState.update {
            it.copy(
                samplesPerLetter = it.samplesPerLetter + (letter to updated),
                isCapturing = false,
                captureProgress = 0f,
                errorMessage = null
            )
        }
        showFeedback("Muestra ${updated.size}/$target de '$letter' capturada ✓")
    }

    fun selectLetter(index: Int) {
        if (_uiState.value.isCapturing) return
        val clamped = index.coerceIn(0, allLetters.lastIndex)
        _uiState.update {
            it.copy(
                currentLetterIndex = clamped,
                errorMessage = null
            )
        }
    }

    fun nextLetter() {
        if (_uiState.value.isCapturing) return
        val nextIndex = _uiState.value.currentLetterIndex + 1
        if (nextIndex <= allLetters.lastIndex) {
            selectLetter(nextIndex)
        }
    }

    fun previousLetter() {
        if (_uiState.value.isCapturing) return
        val prevIndex = _uiState.value.currentLetterIndex - 1
        if (prevIndex >= 0) {
            selectLetter(prevIndex)
        }
    }

    fun deleteLastSample() {
        if (_uiState.value.isCapturing) return
        val spec = _uiState.value.currentLetterSpec
        val letter = spec.letter
        val currentSamples = _uiState.value.samplesPerLetter[letter] ?: return
        if (currentSamples.isNotEmpty()) {
            val updated = currentSamples.dropLast(1)
            _uiState.update {
                it.copy(
                    samplesPerLetter = it.samplesPerLetter + (letter to updated),
                    errorMessage = null
                )
            }
            showFeedback("Última muestra eliminada. Restan ${updated.size}/${spec.targetSamples}")
        }
    }

    fun clearCurrentLetterSamples() {
        if (_uiState.value.isCapturing) return
        val spec = _uiState.value.currentLetterSpec
        val letter = spec.letter
        _uiState.update {
            it.copy(
                samplesPerLetter = it.samplesPerLetter + (letter to emptyList()),
                errorMessage = null
            )
        }
        showFeedback("Muestras de '$letter' reiniciadas a 0/${spec.targetSamples}")
    }

    /**
     * Exporta el dataset acumulado en filesDir/preloaded_dataset.json.
     * No toca Room ni la base de datos de producción.
     */
    fun exportDataset() {
        viewModelScope.launch {
            try {
                val jsonArray = JSONArray()
                for (spec in allLetters) {
                    val sequences = _uiState.value.samplesPerLetter[spec.letter] ?: emptyList()
                    for (sequence in sequences) {
                        val obj = JSONObject()
                        obj.put("label", spec.letter)
                        val seqArray = JSONArray()
                        for (frame in sequence) {
                            val frameArray = JSONArray()
                            for (f in frame) {
                                val rounded = Math.round(f * 100000.0) / 100000.0
                                frameArray.put(rounded)
                            }
                            seqArray.put(frameArray)
                        }
                        obj.put("sequence", seqArray)
                        jsonArray.put(obj)
                    }
                }

                val jsonString = jsonArray.toString(2)
                val context = getApplication<Application>()
                val outputFile = File(context.filesDir, "preloaded_dataset.json")
                outputFile.writeText(jsonString)

                Log.d("DatasetRecorder", "Exportadas ${jsonArray.length()} muestras a ${outputFile.absolutePath}")

                _uiState.update {
                    it.copy(
                        exportPath = outputFile.absolutePath,
                        exportSuccessDialogVisible = true,
                        errorMessage = null
                    )
                }
            } catch (e: Exception) {
                Log.e("DatasetRecorder", "Error exportando dataset", e)
                _uiState.update {
                    it.copy(errorMessage = "Error al exportar dataset: ${e.message}")
                }
            }
        }
    }

    fun dismissExportDialog() {
        _uiState.update { it.copy(exportSuccessDialogVisible = false) }
    }

    private fun showFeedback(message: String) {
        feedbackDismissJob?.cancel()
        _uiState.update { it.copy(feedbackMessage = message) }
        feedbackDismissJob = viewModelScope.launch {
            delay(2500)
            _uiState.update { it.copy(feedbackMessage = null) }
        }
    }

    override fun onCleared() {
        super.onCleared()
        gestureHelper?.clear()
        gestureHelper = null
    }
}
```

#### Módulo de Juegos y Gamificación (Games Hub, Guess, Memory, Speed)

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/Game.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/GamesScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/GamesViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.core.data.repository.DatasetRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

data class GamesUiState(
    val signs: List<DatasetRepository.SignInfo> = emptyList(),
    val totalSamples: Int = 0
) {
    val signsCount: Int get() = signs.size
    val hasTrainedSigns: Boolean get() = signs.isNotEmpty()
}

class GamesViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = DatasetRepository.getInstance(application)

    private val _uiState = MutableStateFlow(
        GamesUiState(
            signs = repository.signs.value,
            totalSamples = repository.totalSamples.value
        )
    )
    val uiState: StateFlow<GamesUiState> = _uiState.asStateFlow()

    init {
        viewModelScope.launch {
            repository.signs.collect { signsList ->
                _uiState.update { it.copy(signs = signsList) }
            }
        }
        viewModelScope.launch {
            repository.totalSamples.collect { total ->
                _uiState.update { it.copy(totalSamples = total) }
            }
        }
    }
}
```

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/GamePlaceholderScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/guess/GuessGameScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/guess/GuessGameViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games.guess

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.GestureRecognizerHelper
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.local.entities.GameSessionEntity
import com.example.traductorlsv.core.data.preferences.PreferencesManager
import com.example.traductorlsv.core.data.repository.DatasetRepository
import com.example.traductorlsv.core.domain.usecase.AchievementsChecker
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

/**
 * Máquina de estados para el juego de Adivinanza de Señas.
 */
sealed class GuessGameState {
    data class Countdown(val secondsRemaining: Int) : GuessGameState()
    data class Playing(
        val currentRound: Int,
        val totalRounds: Int,
        val targetSign: String,
        val detectedSign: String,
        val consecutiveMatches: Int
    ) : GuessGameState()
    data class Success(
        val currentRound: Int,
        val totalRounds: Int,
        val targetSign: String
    ) : GuessGameState()
    data class Finished(
        val correctCount: Int,
        val totalRounds: Int,
        val accuracy: Float,
        val failedSigns: List<String>
    ) : GuessGameState()
    data class Aborted(val reason: String) : GuessGameState()
}

data class GuessGameUiState(
    val gameState: GuessGameState = GuessGameState.Countdown(3),
    val hasCameraPermission: Boolean = false,
    val gestureResult: GestureRecognizerResult? = null,
    val imageWidth: Int = 1,
    val imageHeight: Int = 1,
    val showExitDialog: Boolean = false
)

class GuessGameViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = DatasetRepository.getInstance(application)
    private val preferencesManager = PreferencesManager(application)
    private val activityDao = TraductorDatabase.getInstance(application).activityDao()
    private val achievementsChecker = AchievementsChecker(application)
    private val _uiState = MutableStateFlow(GuessGameUiState())
    val uiState: StateFlow<GuessGameUiState> = _uiState.asStateFlow()

    private var gestureHelper: GestureRecognizerHelper? = null
    private val rollingBuffer = mutableListOf<List<NormalizedLandmark>>()

    private var roundTargets = listOf<String>()
    private var currentRoundIndex = 0
    private var correctCount = 0
    private val failedSigns = mutableListOf<String>()

    private var countdownJob: Job? = null
    private var successTransitionJob: Job? = null

    init {
        gestureHelper = GestureRecognizerHelper(application) { result, height, width ->
            onFrameProcessed(result, height, width)
        }
        startGame()
    }

    fun startGame() {
        countdownJob?.cancel()
        successTransitionJob?.cancel()
        rollingBuffer.clear()
        correctCount = 0
        failedSigns.clear()
        currentRoundIndex = 0

        val availableSigns = repository.signs.value
        if (availableSigns.isEmpty()) {
            _uiState.update {
                it.copy(
                    gameState = GuessGameState.Aborted(
                        "No tienes señas entrenadas en tu vocabulario. Entrena al menos una seña para comenzar a jugar."
                    )
                )
            }
            return
        }

        val availableLabels = availableSigns.map { it.label }
        val targets = mutableListOf<String>()
        while (targets.size < 10) {
            targets.addAll(availableLabels.shuffled())
        }
        roundTargets = targets.take(10)

        countdownJob = viewModelScope.launch {
            for (sec in 3 downTo 1) {
                _uiState.update { it.copy(gameState = GuessGameState.Countdown(sec)) }
                delay(1000)
            }
            startRound(0)
        }
    }

    private fun startRound(index: Int) {
        if (index >= roundTargets.size) {
            finishGame()
            return
        }
        currentRoundIndex = index
        rollingBuffer.clear()
        val target = roundTargets[index]
        _uiState.update {
            it.copy(
                gameState = GuessGameState.Playing(
                    currentRound = index + 1,
                    totalRounds = roundTargets.size,
                    targetSign = target,
                    detectedSign = "...",
                    consecutiveMatches = 0
                )
            )
        }
    }

    private fun onFrameProcessed(
        result: GestureRecognizerResult,
        height: Int,
        width: Int
    ) {
        _uiState.update {
            it.copy(
                gestureResult = result,
                imageHeight = height,
                imageWidth = width
            )
        }

        val state = _uiState.value.gameState
        if (state !is GuessGameState.Playing) return

        val handLandmarks = result.landmarks().firstOrNull()
        if (handLandmarks != null) {
            rollingBuffer.add(handLandmarks)
            if (rollingBuffer.size > 30) {
                rollingBuffer.removeAt(0)
            }
            if (rollingBuffer.size >= 15) {
                val recognized = repository.classifySequence(rollingBuffer.toList(), k = 3)
                val isMatch = recognized.equals(state.targetSign, ignoreCase = true)
                if (isMatch) {
                    val newMatches = state.consecutiveMatches + 1
                    if (newMatches >= 3) {
                        onRoundSuccess(state)
                    } else {
                        _uiState.update {
                            it.copy(
                                gameState = state.copy(
                                    detectedSign = recognized,
                                    consecutiveMatches = newMatches
                                )
                            )
                        }
                    }
                } else {
                    _uiState.update {
                        it.copy(
                            gameState = state.copy(
                                detectedSign = recognized,
                                consecutiveMatches = 0
                            )
                        )
                    }
                }
            }
        } else {
            rollingBuffer.clear()
            if (state.detectedSign != "...") {
                _uiState.update {
                    it.copy(
                        gameState = state.copy(
                            detectedSign = "...",
                            consecutiveMatches = 0
                        )
                    )
                }
            }
        }
    }

    private fun onRoundSuccess(state: GuessGameState.Playing) {
        correctCount++
        rollingBuffer.clear()
        _uiState.update {
            it.copy(
                gameState = GuessGameState.Success(
                    currentRound = state.currentRound,
                    totalRounds = state.totalRounds,
                    targetSign = state.targetSign
                )
            )
        }
        successTransitionJob?.cancel()
        successTransitionJob = viewModelScope.launch {
            delay(1200)
            startRound(currentRoundIndex + 1)
        }
    }

    fun skipRound() {
        val state = _uiState.value.gameState
        if (state !is GuessGameState.Playing) return
        failedSigns.add(state.targetSign)
        rollingBuffer.clear()
        startRound(currentRoundIndex + 1)
    }

    private fun finishGame() {
        val total = roundTargets.size
        val accuracy = if (total > 0) correctCount.toFloat() / total.toFloat() else 0f
        viewModelScope.launch {
            preferencesManager.saveBestScoreGuess(correctCount)
            activityDao.insertGameSession(
                GameSessionEntity(
                    gameType = "GUESS",
                    score = correctCount,
                    maxPossibleScore = total,
                    accuracy = accuracy
                )
            )
            achievementsChecker.checkAfterGamePlayed("GUESS", correctCount)
        }
        _uiState.update {
            it.copy(
                gameState = GuessGameState.Finished(
                    correctCount = correctCount,
                    totalRounds = total,
                    accuracy = accuracy,
                    failedSigns = failedSigns.toList()
                )
            )
        }
    }

    fun recognizeFrame(mpImage: MPImage, timestampMs: Long) {
        gestureHelper?.recognizeAsync(mpImage, timestampMs, 0)
    }

    fun setCameraPermission(granted: Boolean) {
        _uiState.update { it.copy(hasCameraPermission = granted) }
    }

    fun requestExit() {
        val state = _uiState.value.gameState
        if (state is GuessGameState.Finished || state is GuessGameState.Aborted) {
            // No confirmation needed if finished or aborted
        } else {
            _uiState.update { it.copy(showExitDialog = true) }
        }
    }

    fun dismissExitDialog() {
        _uiState.update { it.copy(showExitDialog = false) }
    }

    fun restartGame() {
        startGame()
    }

    override fun onCleared() {
        countdownJob?.cancel()
        successTransitionJob?.cancel()
        gestureHelper?.clear()
        gestureHelper = null
        super.onCleared()
    }
}
```

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/memory/MemoryGameScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/memory/MemoryGameViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games.memory

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.GestureRecognizerHelper
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.local.entities.GameSessionEntity
import com.example.traductorlsv.core.data.preferences.PreferencesManager
import com.example.traductorlsv.core.data.repository.DatasetRepository
import com.example.traductorlsv.core.domain.usecase.AchievementsChecker
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch
import kotlin.math.max

/**
 * Máquina de estados para el juego de Memoria Visual de Señas.
 */
sealed class MemoryGameState {
    data class Countdown(val secondsRemaining: Int) : MemoryGameState()
    data class ShowingSequence(
        val level: Int,
        val sequence: List<String>,
        val currentShownIndex: Int,
        val progress: Float
    ) : MemoryGameState()
    data class Playing(
        val level: Int,
        val sequence: List<String>,
        val completedCount: Int,
        val expectedSign: String,
        val detectedSign: String,
        val consecutiveMatches: Int
    ) : MemoryGameState()
    data class LevelUp(
        val nextLevel: Int,
        val sequence: List<String>
    ) : MemoryGameState()
    data class Finished(
        val maxLevelReached: Int,
        val totalSignsMemorized: Int,
        val isNewRecord: Boolean,
        val bestLevel: Int
    ) : MemoryGameState()
    data class Aborted(val reason: String) : MemoryGameState()
}

data class MemoryGameUiState(
    val gameState: MemoryGameState = MemoryGameState.Countdown(3),
    val hasCameraPermission: Boolean = false,
    val gestureResult: GestureRecognizerResult? = null,
    val imageWidth: Int = 1,
    val imageHeight: Int = 1,
    val showExitDialog: Boolean = false,
    val bestLevel: Int = 0
)

class MemoryGameViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = DatasetRepository.getInstance(application)
    private val preferencesManager = PreferencesManager(application)
    private val activityDao = TraductorDatabase.getInstance(application).activityDao()
    private val achievementsChecker = AchievementsChecker(application)
    private val _uiState = MutableStateFlow(MemoryGameUiState())
    val uiState: StateFlow<MemoryGameUiState> = _uiState.asStateFlow()

    private var gestureHelper: GestureRecognizerHelper? = null
    private val rollingBuffer = mutableListOf<List<NormalizedLandmark>>()

    private var currentSequence = mutableListOf<String>()
    private var currentLevel = 1
    private var totalSignsMemorized = 0
    private var bestLevel = 0

    private var sequenceJob: Job? = null
    private var countdownJob: Job? = null
    private var transitionJob: Job? = null

    init {
        viewModelScope.launch {
            bestLevel = preferencesManager.bestScoreMemory.first()
            _uiState.update { it.copy(bestLevel = bestLevel) }
        }

        gestureHelper = GestureRecognizerHelper(application) { result, height, width ->
            onFrameProcessed(result, height, width)
        }
        startGame()
    }

    fun startGame() {
        countdownJob?.cancel()
        sequenceJob?.cancel()
        transitionJob?.cancel()
        rollingBuffer.clear()
        currentLevel = 1
        totalSignsMemorized = 0
        currentSequence.clear()

        val availableSigns = repository.signs.value
        if (availableSigns.isEmpty()) {
            _uiState.update {
                it.copy(
                    gameState = MemoryGameState.Aborted(
                        "No tienes señas entrenadas en tu vocabulario. Entrena al menos una seña para comenzar a jugar."
                    )
                )
            }
            return
        }

        // Generar las primeras 2 señas para el Nivel 1
        val availableLabels = availableSigns.map { it.label }
        currentSequence.add(availableLabels.random())
        currentSequence.add(availableLabels.random())

        countdownJob = viewModelScope.launch {
            for (sec in 3 downTo 1) {
                _uiState.update { it.copy(gameState = MemoryGameState.Countdown(sec)) }
                delay(1000)
            }
            showSequenceForCurrentLevel()
        }
    }

    private fun showSequenceForCurrentLevel() {
        sequenceJob?.cancel()
        rollingBuffer.clear()
        sequenceJob = viewModelScope.launch {
            val seq = currentSequence.toList()
            for (i in seq.indices) {
                // Animar el progreso de cada seña por 1.5 segundos
                val steps = 15
                for (s in 1..steps) {
                    val progress = s.toFloat() / steps.toFloat()
                    _uiState.update {
                        it.copy(
                            gameState = MemoryGameState.ShowingSequence(
                                level = currentLevel,
                                sequence = seq,
                                currentShownIndex = i,
                                progress = progress
                            )
                        )
                    }
                    delay(100)
                }
            }

            // Iniciar fase de reproducción
            startPlayingPhase()
        }
    }

    private fun startPlayingPhase() {
        rollingBuffer.clear()
        _uiState.update {
            it.copy(
                gameState = MemoryGameState.Playing(
                    level = currentLevel,
                    sequence = currentSequence.toList(),
                    completedCount = 0,
                    expectedSign = currentSequence.firstOrNull().orEmpty(),
                    detectedSign = "...",
                    consecutiveMatches = 0
                )
            )
        }
    }

    private fun onFrameProcessed(
        result: GestureRecognizerResult,
        height: Int,
        width: Int
    ) {
        _uiState.update {
            it.copy(
                gestureResult = result,
                imageHeight = height,
                imageWidth = width
            )
        }

        val state = _uiState.value.gameState
        if (state !is MemoryGameState.Playing) return

        val handLandmarks = result.landmarks().firstOrNull()
        if (handLandmarks != null) {
            rollingBuffer.add(handLandmarks)
            if (rollingBuffer.size > 30) {
                rollingBuffer.removeAt(0)
            }
            if (rollingBuffer.size >= 15) {
                val recognized = repository.classifySequence(rollingBuffer.toList(), k = 3)
                val isExpected = recognized.equals(state.expectedSign, ignoreCase = true)

                if (isExpected) {
                    val newMatches = state.consecutiveMatches + 1
                    if (newMatches >= 3) {
                        onSignMatched(state)
                    } else {
                        _uiState.update {
                            it.copy(
                                gameState = state.copy(
                                    detectedSign = recognized,
                                    consecutiveMatches = newMatches
                                )
                            )
                        }
                    }
                } else {
                    // Si detecta una seña diferente con alta confianza y no es ruido
                    if (recognized != "..." && recognized != "Sin datos" && recognized != "Error") {
                        val availableLabels = repository.signs.value.map { it.label }
                        if (availableLabels.any { it.equals(recognized, ignoreCase = true) }) {
                            // Se equivocó de seña en la secuencia
                            val newMatches = state.consecutiveMatches + 1
                            if (newMatches >= 3) {
                                onWrongSignDetected(state, recognized)
                                return
                            }
                        }
                    }
                    _uiState.update {
                        it.copy(
                            gameState = state.copy(
                                detectedSign = recognized,
                                consecutiveMatches = 0
                            )
                        )
                    }
                }
            }
        } else {
            rollingBuffer.clear()
            if (state.detectedSign != "...") {
                _uiState.update {
                    it.copy(
                        gameState = state.copy(
                            detectedSign = "...",
                            consecutiveMatches = 0
                        )
                    )
                }
            }
        }
    }

    private fun onSignMatched(state: MemoryGameState.Playing) {
        rollingBuffer.clear()
        totalSignsMemorized++
        val nextCompleted = state.completedCount + 1

        if (nextCompleted >= state.sequence.size) {
            // Nivel completado!
            currentLevel++
            val availableSigns = repository.signs.value.map { it.label }
            currentSequence.add(availableSigns.random())

            _uiState.update {
                it.copy(
                    gameState = MemoryGameState.LevelUp(
                        nextLevel = currentLevel,
                        sequence = currentSequence.toList()
                    )
                )
            }

            transitionJob?.cancel()
            transitionJob = viewModelScope.launch {
                delay(1200)
                showSequenceForCurrentLevel()
            }
        } else {
            // Siguiente seña en la secuencia actual
            val nextExpected = state.sequence[nextCompleted]
            _uiState.update {
                it.copy(
                    gameState = state.copy(
                        completedCount = nextCompleted,
                        expectedSign = nextExpected,
                        detectedSign = "¡Correcto!",
                        consecutiveMatches = 0
                    )
                )
            }
        }
    }

    private fun onWrongSignDetected(state: MemoryGameState.Playing, wrongSign: String) {
        rollingBuffer.clear()
        finishGame(maxLevel = max(1, currentLevel - 1))
    }

    fun giveUp() {
        finishGame(maxLevel = max(1, currentLevel - 1))
    }

    private fun finishGame(maxLevel: Int) {
        sequenceJob?.cancel()
        transitionJob?.cancel()
        rollingBuffer.clear()

        viewModelScope.launch {
            val isNewRecord = preferencesManager.saveBestScoreMemory(maxLevel)
            bestLevel = preferencesManager.bestScoreMemory.first()
            activityDao.insertGameSession(
                GameSessionEntity(
                    gameType = "MEMORY",
                    score = maxLevel,
                    maxPossibleScore = maxLevel,
                    accuracy = 1.0f
                )
            )
            achievementsChecker.checkAfterGamePlayed("MEMORY", maxLevel)

            _uiState.update {
                it.copy(
                    bestLevel = bestLevel,
                    gameState = MemoryGameState.Finished(
                        maxLevelReached = maxLevel,
                        totalSignsMemorized = totalSignsMemorized,
                        isNewRecord = isNewRecord,
                        bestLevel = bestLevel
                    )
                )
            }
        }
    }

    fun recognizeFrame(mpImage: MPImage, timestampMs: Long) {
        gestureHelper?.recognizeAsync(mpImage, timestampMs, 0)
    }

    fun setCameraPermission(granted: Boolean) {
        _uiState.update { it.copy(hasCameraPermission = granted) }
    }

    fun requestExit() {
        val state = _uiState.value.gameState
        if (state is MemoryGameState.Finished || state is MemoryGameState.Aborted) {
            // Permitir salida directa
        } else {
            _uiState.update { it.copy(showExitDialog = true) }
        }
    }

    fun dismissExitDialog() {
        _uiState.update { it.copy(showExitDialog = false) }
    }

    fun restartGame() {
        startGame()
    }

    override fun onCleared() {
        countdownJob?.cancel()
        sequenceJob?.cancel()
        transitionJob?.cancel()
        gestureHelper?.clear()
        gestureHelper = null
        super.onCleared()
    }
}
```

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/speed/SpeedGameScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/games/speed/SpeedGameViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.games.speed

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.GestureRecognizerHelper
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.local.entities.GameSessionEntity
import com.example.traductorlsv.core.data.preferences.PreferencesManager
import com.example.traductorlsv.core.data.repository.DatasetRepository
import com.example.traductorlsv.core.domain.usecase.AchievementsChecker
import com.google.mediapipe.framework.image.MPImage
import com.google.mediapipe.tasks.components.containers.NormalizedLandmark
import com.google.mediapipe.tasks.vision.gesturerecognizer.GestureRecognizerResult
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.launch

/**
 * Máquina de estados para el juego de Velocidad de Señas (30 segundos).
 */
sealed class SpeedGameState {
    data class Countdown(val secondsRemaining: Int) : SpeedGameState()
    data class Playing(
        val timeLeftSeconds: Int,
        val currentSign: String,
        val correctCount: Int,
        val detectedSign: String,
        val consecutiveMatches: Int
    ) : SpeedGameState()
    data class Finished(
        val finalScore: Int,
        val isNewRecord: Boolean,
        val bestScore: Int
    ) : SpeedGameState()
    data class Aborted(val reason: String) : SpeedGameState()
}

data class SpeedGameUiState(
    val gameState: SpeedGameState = SpeedGameState.Countdown(3),
    val hasCameraPermission: Boolean = false,
    val gestureResult: GestureRecognizerResult? = null,
    val imageWidth: Int = 1,
    val imageHeight: Int = 1,
    val showExitDialog: Boolean = false,
    val bestScore: Int = 0
)

class SpeedGameViewModel(application: Application) : AndroidViewModel(application) {

    private val repository = DatasetRepository.getInstance(application)
    private val preferencesManager = PreferencesManager(application)
    private val activityDao = TraductorDatabase.getInstance(application).activityDao()
    private val achievementsChecker = AchievementsChecker(application)
    private val _uiState = MutableStateFlow(SpeedGameUiState())
    val uiState: StateFlow<SpeedGameUiState> = _uiState.asStateFlow()

    private var gestureHelper: GestureRecognizerHelper? = null
    private val rollingBuffer = mutableListOf<List<NormalizedLandmark>>()

    private var currentSign = ""
    private var correctCount = 0
    private var bestScore = 0

    private var timerJob: Job? = null
    private var countdownJob: Job? = null

    init {
        viewModelScope.launch {
            bestScore = preferencesManager.bestScoreSpeed.first()
            _uiState.update { it.copy(bestScore = bestScore) }
        }

        gestureHelper = GestureRecognizerHelper(application) { result, height, width ->
            onFrameProcessed(result, height, width)
        }
        startGame()
    }

    fun startGame() {
        countdownJob?.cancel()
        timerJob?.cancel()
        rollingBuffer.clear()
        correctCount = 0

        val availableSigns = repository.signs.value
        if (availableSigns.isEmpty()) {
            _uiState.update {
                it.copy(
                    gameState = SpeedGameState.Aborted(
                        "No tienes señas entrenadas en tu vocabulario. Entrena al menos una seña para comenzar a jugar."
                    )
                )
            }
            return
        }

        countdownJob = viewModelScope.launch {
            for (sec in 3 downTo 1) {
                _uiState.update { it.copy(gameState = SpeedGameState.Countdown(sec)) }
                delay(1000)
            }
            startSpeedRound()
        }
    }

    private fun startSpeedRound() {
        currentSign = pickNextSign("")
        _uiState.update {
            it.copy(
                gameState = SpeedGameState.Playing(
                    timeLeftSeconds = 30,
                    currentSign = currentSign,
                    correctCount = 0,
                    detectedSign = "...",
                    consecutiveMatches = 0
                )
            )
        }

        timerJob?.cancel()
        timerJob = viewModelScope.launch {
            for (sec in 29 downTo 0) {
                delay(1000)
                val state = _uiState.value.gameState
                if (state is SpeedGameState.Playing) {
                    _uiState.update {
                        it.copy(
                            gameState = state.copy(timeLeftSeconds = sec)
                        )
                    }
                }
            }
            finishGame()
        }
    }

    private fun pickNextSign(previous: String): String {
        val available = repository.signs.value.map { it.label }
        if (available.isEmpty()) return ""
        if (available.size == 1) return available[0]
        val filtered = available.filter { !it.equals(previous, ignoreCase = true) }
        return if (filtered.isNotEmpty()) filtered.random() else available.random()
    }

    private fun onFrameProcessed(
        result: GestureRecognizerResult,
        height: Int,
        width: Int
    ) {
        _uiState.update {
            it.copy(
                gestureResult = result,
                imageHeight = height,
                imageWidth = width
            )
        }

        val state = _uiState.value.gameState
        if (state !is SpeedGameState.Playing) return

        val handLandmarks = result.landmarks().firstOrNull()
        if (handLandmarks != null) {
            rollingBuffer.add(handLandmarks)
            if (rollingBuffer.size > 30) {
                rollingBuffer.removeAt(0)
            }
            if (rollingBuffer.size >= 15) {
                val recognized = repository.classifySequence(rollingBuffer.toList(), k = 3)
                val isMatch = recognized.equals(state.currentSign, ignoreCase = true)

                if (isMatch) {
                    val newMatches = state.consecutiveMatches + 1
                    if (newMatches >= 3) {
                        onSignMatched(state)
                    } else {
                        _uiState.update {
                            it.copy(
                                gameState = state.copy(
                                    detectedSign = recognized,
                                    consecutiveMatches = newMatches
                                )
                            )
                        }
                    }
                } else {
                    _uiState.update {
                        it.copy(
                            gameState = state.copy(
                                detectedSign = recognized,
                                consecutiveMatches = 0
                            )
                        )
                    }
                }
            }
        } else {
            rollingBuffer.clear()
            if (state.detectedSign != "...") {
                _uiState.update {
                    it.copy(
                        gameState = state.copy(
                            detectedSign = "...",
                            consecutiveMatches = 0
                        )
                    )
                }
            }
        }
    }

    private fun onSignMatched(state: SpeedGameState.Playing) {
        rollingBuffer.clear()
        correctCount++
        currentSign = pickNextSign(state.currentSign)

        _uiState.update {
            it.copy(
                gameState = state.copy(
                    currentSign = currentSign,
                    correctCount = correctCount,
                    detectedSign = "¡Punto!",
                    consecutiveMatches = 0
                )
            )
        }
    }

    fun skipSign() {
        val state = _uiState.value.gameState
        if (state !is SpeedGameState.Playing) return
        rollingBuffer.clear()
        currentSign = pickNextSign(state.currentSign)
        _uiState.update {
            it.copy(
                gameState = state.copy(
                    currentSign = currentSign,
                    consecutiveMatches = 0,
                    detectedSign = "..."
                )
            )
        }
    }

    private fun finishGame() {
        timerJob?.cancel()
        rollingBuffer.clear()

        viewModelScope.launch {
            val isNewRecord = preferencesManager.saveBestScoreSpeed(correctCount)
            bestScore = preferencesManager.bestScoreSpeed.first()
            activityDao.insertGameSession(
                GameSessionEntity(
                    gameType = "SPEED",
                    score = correctCount,
                    maxPossibleScore = correctCount,
                    accuracy = 1.0f
                )
            )
            achievementsChecker.checkAfterGamePlayed("SPEED", correctCount)

            _uiState.update {
                it.copy(
                    bestScore = bestScore,
                    gameState = SpeedGameState.Finished(
                        finalScore = correctCount,
                        isNewRecord = isNewRecord,
                        bestScore = bestScore
                    )
                )
            }
        }
    }

    fun recognizeFrame(mpImage: MPImage, timestampMs: Long) {
        gestureHelper?.recognizeAsync(mpImage, timestampMs, 0)
    }

    fun setCameraPermission(granted: Boolean) {
        _uiState.update { it.copy(hasCameraPermission = granted) }
    }

    fun requestExit() {
        val state = _uiState.value.gameState
        if (state is SpeedGameState.Finished || state is SpeedGameState.Aborted) {
            // Salida directa
        } else {
            _uiState.update { it.copy(showExitDialog = true) }
        }
    }

    fun dismissExitDialog() {
        _uiState.update { it.copy(showExitDialog = false) }
    }

    fun restartGame() {
        startGame()
    }

    override fun onCleared() {
        countdownJob?.cancel()
        timerJob?.cancel()
        gestureHelper?.clear()
        gestureHelper = null
        super.onCleared()
    }
}
```

#### Estadísticas y Progreso del Usuario

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/stats/StatsScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/stats/StatsViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.stats

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.core.data.local.TraductorDatabase
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale

data class DayActivity(
    val dayOfWeek: String, // "Lun", "Mar", etc.
    val count: Int,        // Traducciones + partidas de ese día
    val isToday: Boolean = false
)

data class AchievementUi(
    val id: String,
    val title: String,
    val description: String,
    val iconName: String,
    val isUnlocked: Boolean,
    val unlockedAt: Long? = null
)

data class StatsUiState(
    val currentStreak: Int = 0,
    val longestStreak: Int = 0,
    val totalSignsLearned: Int = 0,
    val totalGamesPlayed: Int = 0,
    val last7DaysActivity: List<DayActivity> = emptyList(),
    val achievements: List<AchievementUi> = emptyList(),
    val maxWeeklyCount: Int = 0
)

class StatsViewModel(application: Application) : AndroidViewModel(application) {

    private val db = TraductorDatabase.getInstance(application)
    private val streakDao = db.streakDao()
    private val signSampleDao = db.signSampleDao()
    private val activityDao = db.activityDao()
    private val achievementDao = db.achievementDao()

    private val _uiState = MutableStateFlow(StatsUiState())
    val uiState: StateFlow<StatsUiState> = _uiState.asStateFlow()

    init {
        observeStats()
    }

    private fun observeStats() {
        // Calcular inicio de hace 6 días (para un total de 7 días incluyendo hoy)
        val calendar = Calendar.getInstance().apply {
            add(Calendar.DAY_OF_YEAR, -6)
            set(Calendar.HOUR_OF_DAY, 0)
            set(Calendar.MINUTE, 0)
            set(Calendar.SECOND, 0)
            set(Calendar.MILLISECOND, 0)
        }
        val sevenDaysAgoStart = calendar.timeInMillis

        val recentActivityFlow = combine(
            activityDao.getGameSessionsSinceFlow(sevenDaysAgoStart),
            activityDao.getTranslationsSinceFlow(sevenDaysAgoStart)
        ) { games, translations ->
            Pair(games, translations)
        }

        viewModelScope.launch {
            combine(
                streakDao.getStreakFlow(),
                signSampleDao.getDistinctSignsCountFlow(),
                activityDao.getTotalGameSessionsCount(),
                achievementDao.getAllAchievements(),
                recentActivityFlow
            ) { streak, distinctSigns, totalGames, achievementsList, (recentGames, recentTranslations) ->
                
                // Construir actividad de los últimos 7 días
                val dayFormat = SimpleDateFormat("EEE", Locale.forLanguageTag("es"))
                val daysList = mutableListOf<DayActivity>()

                for (dayOffset in 6 downTo 0) {
                    val dayCal = Calendar.getInstance().apply {
                        add(Calendar.DAY_OF_YEAR, -dayOffset)
                        set(Calendar.HOUR_OF_DAY, 0)
                        set(Calendar.MINUTE, 0)
                        set(Calendar.SECOND, 0)
                        set(Calendar.MILLISECOND, 0)
                    }
                    val startOfDay = dayCal.timeInMillis
                    dayCal.set(Calendar.HOUR_OF_DAY, 23)
                    dayCal.set(Calendar.MINUTE, 59)
                    dayCal.set(Calendar.SECOND, 59)
                    dayCal.set(Calendar.MILLISECOND, 999)
                    val endOfDay = dayCal.timeInMillis

                    val gamesCount = recentGames.count { it.timestamp in startOfDay..endOfDay }
                    val translationsCount = recentTranslations.count { it.timestamp in startOfDay..endOfDay }
                    val totalDayCount = gamesCount + translationsCount

                    val rawDayName = dayFormat.format(dayCal.time)
                        .replace(".", "")
                        .trim()
                    val dayName = rawDayName.replaceFirstChar { it.uppercase() }

                    daysList.add(
                        DayActivity(
                            dayOfWeek = dayName,
                            count = totalDayCount,
                            isToday = (dayOffset == 0)
                        )
                    )
                }

                val maxCount = daysList.maxOfOrNull { it.count } ?: 0

                val achievementsUi = achievementsList.map { entity ->
                    AchievementUi(
                        id = entity.id,
                        title = entity.title,
                        description = entity.description,
                        iconName = entity.iconName,
                        isUnlocked = entity.unlockedAt != null,
                        unlockedAt = entity.unlockedAt
                    )
                }

                StatsUiState(
                    currentStreak = streak?.currentStreak ?: 0,
                    longestStreak = streak?.bestStreak ?: 0,
                    totalSignsLearned = distinctSigns,
                    totalGamesPlayed = totalGames,
                    last7DaysActivity = daysList,
                    achievements = achievementsUi,
                    maxWeeklyCount = maxCount
                )
            }.collect { newState ->
                _uiState.value = newState
            }
        }
    }
}
```

#### Perfil de Usuario y Ajustes

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/profile/ProfileScreen.kt`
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

##### Archivo: `app/src/main/java/com/example/traductorlsv/ui/screens/profile/ProfileViewModel.kt`
```kotlin
package com.example.traductorlsv.ui.screens.profile

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.example.traductorlsv.core.data.local.TraductorDatabase
import com.example.traductorlsv.core.data.preferences.PreferencesManager
import com.example.traductorlsv.core.data.repository.DatasetRepository
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.launch

data class ProfileUiState(
    val userName: String = "Estudiante LSV",
    val xp: Int = 0,
    val level: Int = 1,
    val currentLevelXp: Int = 0,
    val nextLevelXp: Int = 100,
    val levelProgress: Float = 0f,
    val totalTranslations: Int = 0,
    val totalGamesPlayed: Int = 0,
    val soundEnabled: Boolean = true,
    val vibrationEnabled: Boolean = true,
    val isResetting: Boolean = false,
    val isClearingDataset: Boolean = false
)

class ProfileViewModel(application: Application) : AndroidViewModel(application) {

    private val preferencesManager = PreferencesManager(application)
    private val db = TraductorDatabase.getInstance(application)
    private val activityDao = db.activityDao()
    private val streakDao = db.streakDao()
    private val achievementDao = db.achievementDao()
    private val datasetRepository = DatasetRepository.getInstance(application)

    private val _uiState = MutableStateFlow(ProfileUiState())
    val uiState: StateFlow<ProfileUiState> = _uiState.asStateFlow()

    init {
        observeProfileData()
    }

    private fun observeProfileData() {
        val userPrefsFlow = combine(
            preferencesManager.userName,
            preferencesManager.soundEnabled,
            preferencesManager.vibrationEnabled
        ) { name, sound, vibration ->
            Triple(name, sound, vibration)
        }

        viewModelScope.launch {
            combine(
                userPrefsFlow,
                activityDao.getTotalTranslationsCount(),
                activityDao.getTotalGameSessionsCount(),
                streakDao.getStreakFlow()
            ) { (name, sound, vibration), translations, games, streak ->
                val currentStreak = streak?.currentStreak ?: 0
                
                // Cálculo oficial de XP según especificación:
                // XP = (señas_traducidas * 10) + (juegos_ganados * 50) + (racha_actual * 20)
                val totalXp = (translations * 10) + (games * 50) + (currentStreak * 20)
                val calculatedLevel = (totalXp / 100) + 1
                val xpInCurrentLevel = totalXp % 100
                val progressToNextLevel = xpInCurrentLevel / 100f

                ProfileUiState(
                    userName = name,
                    xp = totalXp,
                    level = calculatedLevel,
                    currentLevelXp = xpInCurrentLevel,
                    nextLevelXp = 100,
                    levelProgress = progressToNextLevel,
                    totalTranslations = translations,
                    totalGamesPlayed = games,
                    soundEnabled = sound,
                    vibrationEnabled = vibration
                )
            }.collect { newState ->
                _uiState.value = newState
            }
        }
    }

    fun updateUserName(newName: String) {
        val trimmed = newName.trim()
        if (trimmed.isNotEmpty()) {
            viewModelScope.launch {
                preferencesManager.setUserName(trimmed)
            }
        }
    }

    fun setSoundEnabled(enabled: Boolean) {
        viewModelScope.launch {
            preferencesManager.setSoundEnabled(enabled)
        }
    }

    fun setVibrationEnabled(enabled: Boolean) {
        viewModelScope.launch {
            preferencesManager.setVibrationEnabled(enabled)
        }
    }

    /**
     * Reiniciar Progreso: Borra partidas jugadas, traducciones, reinicia racha y logros,
     * pero NO borra las señas aprendidas en el dataset.
     */
    fun resetProgress(onComplete: () -> Unit = {}) {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(isResetting = true)
            activityDao.deleteAllGameSessions()
            activityDao.deleteAllTranslations()
            streakDao.resetStreak()
            achievementDao.resetAchievements()
            preferencesManager.resetBestScores()
            _uiState.value = _uiState.value.copy(isResetting = false)
            onComplete()
        }
    }

    /**
     * Borrar Dataset: Limpia todas las muestras de señas (en Room y en memoria).
     * NO altera estadísticas, rachas ni progreso.
     */
    fun clearDataset(onComplete: () -> Unit = {}) {
        viewModelScope.launch {
            _uiState.value = _uiState.value.copy(isClearingDataset = true)
            datasetRepository.clearDataset()
            _uiState.value = _uiState.value.copy(isClearingDataset = false)
            onComplete()
        }
    }
}
```

### 4.11 Recursos de la Aplicación (XML Strings, Colors, Themes)
> Definiciones de textos en español, colores base y estilos de aplicación.

#### Archivo: `app/src/main/res/values/strings.xml`
```xml
<resources>
    <string name="app_name">TraductorLSV</string>
</resources>
```

#### Archivo: `app/src/main/res/values/colors.xml`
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

#### Archivo: `app/src/main/res/values/themes.xml`
```xml
<?xml version="1.0" encoding="utf-8"?>
<resources>

    <style name="Theme.TraductorLSV" parent="android:Theme.Material.Light.NoActionBar" />
</resources>
```

---

> *Documento generado automáticamente a partir del código fuente actualizado del proyecto TraductorLSV.* 
