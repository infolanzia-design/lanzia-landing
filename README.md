# Lanzia — Landing bilingüe (Next.js + Vercel)

Bienvenido 👋 Este es el proyecto listo para subir a **Vercel**.

## 🚀 Publicar en Vercel
1. Crea una cuenta gratuita en https://vercel.com/signup
2. Haz clic en **New Project** → **Import** → **Upload** y arrastra esta carpeta.
3. Espera a que el build termine. Verás una URL del tipo `https://lanzia.vercel.app`.
4. (Opcional) Conecta tu dominio `Lanzia.com` en **Settings → Domains**.

## 🌍 Idiomas
- Detecta el idioma del navegador (ES/EN) y permite cambiar manualmente con el switch.
- Puedes editar textos en `pages/index.js` (constantes ES / EN).

## ✉️ Formulario (Formspree)
Este proyecto usa **Formspree** para enviar el formulario a tu email, sin backend.

### Pasos
1. Entra a https://formspree.io y crea una cuenta gratuita (puedes entrar con Google).
2. Crea un **nuevo formulario** y copia el **form endpoint**, por ejemplo:  
   `https://formspree.io/f/abcdxyz`
3. En Vercel ve a **Settings → Environment Variables** del proyecto y crea:
   - **Name:** `NEXT_PUBLIC_FORMSPREE_ACTION`
   - **Value:** pega tu URL de Formspree (ej: `https://formspree.io/f/abcdxyz`)
   - **Environment:** Production y Preview
4. Guarda y **Redeploy** el proyecto. Listo ✅

> Mientras no configures este valor, el formulario mostrará una alerta recordándote configurarlo.

## 🖼️ Logo
El logo SVG está en `public/logo.svg`. Puedes reemplazarlo por otro archivo con el mismo nombre.

## 📦 Scripts locales (opcional)
Si quieres editar y ver en local:
```bash
npm install
npm run dev
```
Luego abre `http://localhost:3000`.

---

© 2025 Lanzia — Todos los derechos reservados
