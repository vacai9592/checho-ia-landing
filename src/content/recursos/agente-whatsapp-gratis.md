---
titulo: "Cómo montar un agente de WhatsApp gratis para tu negocio"
slug: agente-whatsapp-gratis
fecha: 2026-12-28
resumen: "Qué puedes automatizar en WhatsApp sin pagar, cuándo necesitas un agente con IA y los pasos para montar el primero."
borrador: true
---

> **BORRADOR.** Lo marcado como **[Por confirmar]** falta probarlo o revisarlo en la fuente oficial.

## Para quién es esta guía

Para ti, si respondes las mismas preguntas todos los días (precios, horarios, disponibilidad) y quieres empezar sin contratar una agencia.

## Primero: ¿de verdad necesitas un agente con IA?

No siempre. Muchos negocios resuelven buena parte del problema con lo que ya trae la app de WhatsApp Business.

| Opción | Qué hace | Cuándo te sirve | Costo |
|---|---|---|---|
| Mensajes automáticos de la app | Saludo, mensaje de ausencia y respuestas rápidas | Pocas preguntas y casi siempre iguales | Incluidos en la app |
| Agente con IA por la API | Entiende la pregunta y responde con la información de tu negocio | Muchos mensajes y preguntas variadas | **[Por confirmar]** según mensajes, país y herramientas |

## Nivel 1: automatiza con la app

1. Descarga [WhatsApp Business](https://business.whatsapp.com/) y completa el perfil de tu negocio.
2. Entra a las herramientas para la empresa.
3. Activa el **mensaje de bienvenida**: saluda y di qué información necesitas.
4. Activa el **mensaje de ausencia** para cuando no estás atendiendo.
5. Crea **respuestas rápidas** para las preguntas que más se repiten.

**[Por confirmar]** Agregar capturas de cada paso.

## Nivel 2: un agente con IA

### Lo que necesitas

| Pieza | Para qué sirve | Una opción | Qué revisar antes |
|---|---|---|---|
| Conexión con WhatsApp | Recibir y enviar mensajes | [WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/) | Las [tarifas vigentes de Meta](https://developers.facebook.com/docs/whatsapp/pricing) |
| Automatización | Unir las piezas | [n8n](https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.whatsapp/) | Dónde lo vas a instalar y cuánto cuesta |
| Modelo de IA | Entender y redactar la respuesta | [Gemini API](https://ai.google.dev/gemini-api/docs/pricing) | Qué modelos tienen nivel gratis y sus límites |
| Información de tu negocio | Que no invente respuestas | Un documento con precios, horarios y políticas | Que esté al día |

### Paso a paso

1. **Escribe las preguntas** que más te hacen, con la respuesta correcta.
2. **Prepara la conexión** con WhatsApp usando un número de prueba, no el principal.
3. **Arma el flujo:** llega el mensaje, la IA consulta tu información y responde.
4. **Pon límites:** qué puede responder y cuándo debe pasarle el chat a una persona.
5. **Prueba** con alguien de confianza antes de usarlo con clientes.

**[Por confirmar]** Agregar el flujo de ejemplo y las capturas.

### Instrucciones de ejemplo para tu agente

```text
Eres el asistente de [nombre del negocio].
Responde corto, amable y en español.
Usa solo la información que te doy abajo.
Si no sabes algo, dilo y ofrece pasar el chat a una persona.
Nunca inventes precios, fechas ni descuentos.
```

## ¿Es gratis de verdad?

- **Nivel 1:** sí, son funciones incluidas en la app.
- **Nivel 2:** puede tener costos. Dependen de los mensajes, del modelo de IA y de dónde corre la automatización.

**[Por confirmar]** Las reglas de cobro de WhatsApp cambiaron en 2026. Falta validar en la página de Meta el cupo gratis y la tarifa por país antes de publicar cifras.

## Errores que conviene evitar

- Conectar tu número principal sin haber probado antes.
- Dejar que la IA responda sin darle la información del negocio.
- No ofrecer una salida para hablar con una persona.
- Ocultar que quien responde es un asistente automático.

## Lista de verificación

- Tengo escritas mis preguntas frecuentes con su respuesta.
- Revisé las tarifas de cada herramienta.
- Probé el agente con un número de prueba.
- Definí cuándo entra una persona al chat.
