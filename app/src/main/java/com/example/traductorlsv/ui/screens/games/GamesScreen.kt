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
