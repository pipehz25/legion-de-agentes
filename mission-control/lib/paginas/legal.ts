/**
 * Paginas publicas (sin sesion) que Google exige para pasar la app de OAuth
 * de YouTube de "Testing" a "In production": pagina de inicio y politica de
 * privacidad (pantalla de consentimiento > Branding). En ingles, porque las
 * revisa Google. Sin datos personales: el contacto es el correo de soporte
 * que muestra la propia pantalla de consentimiento.
 */

const ESTILO = `
  :root { color-scheme: light dark; }
  body { font-family: system-ui, -apple-system, "Segoe UI", sans-serif; max-width: 720px;
         margin: 0 auto; padding: 40px 20px 64px; line-height: 1.6; }
  h1 { font-size: 1.8rem; margin-bottom: 0.2rem; }
  h2 { font-size: 1.15rem; margin-top: 2rem; }
  .sub { opacity: 0.7; margin-top: 0; }
  a { color: #2563eb; }
  footer { margin-top: 3rem; font-size: 0.9rem; opacity: 0.7; }
`;

function pagina(titulo: string, cuerpo: string): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<style>${ESTILO}</style>
</head>
<body>
${cuerpo}
<footer><a href="/about">Home</a> &middot; <a href="/privacy">Privacy policy</a></footer>
</body>
</html>`;
}

export const ABOUT_HTML = pagina(
  "Legion Publicador",
  `<h1>Legion Publicador</h1>
<p class="sub">An internal publishing tool of Legion de Agentes</p>

<p>Legion de Agentes is a small content studio. Legion Publicador is the internal tool we use to
publish the short videos we produce to the YouTube channels that we own and operate. It uses the
official YouTube Data API.</p>

<p>It is not a public service. Only the studio's own operators sign in with it, and only to manage
their own channels.</p>

<h2>What it does</h2>
<ul>
  <li>Uploads videos we produced to our own YouTube channels.</li>
  <li>Sets each video's title, description, tags and thumbnail.</li>
  <li>Keeps every new upload private until a person reviews it, then schedules or publishes it.</li>
  <li>Reads the status and public statistics of the videos on those channels.</li>
</ul>

<h2>Privacy</h2>
<p>See our <a href="/privacy">privacy policy</a> for how the tool handles Google user data.</p>`,
);

export const PRIVACY_HTML = pagina(
  "Privacy policy - Legion Publicador",
  `<h1>Privacy policy</h1>
<p class="sub">Legion Publicador &middot; Effective December 4, 2026</p>

<h2>1. Who we are</h2>
<p>Legion Publicador is an internal tool of Legion de Agentes, a small content studio. Only the
studio's operators use it, to publish videos to YouTube channels that we own and operate.</p>

<h2>2. Google data we access</h2>
<p>When an operator signs in with Google and authorizes a YouTube channel, the tool requests these
YouTube Data API permissions:</p>
<ul>
  <li><code>youtube.upload</code>: to upload videos to that channel.</li>
  <li><code>youtube</code>: to set a video's details and thumbnail and to schedule or publish it.</li>
  <li><code>youtube.readonly</code>: to read the status and statistics of the channel's videos.</li>
</ul>
<p>We use this access only on the channels the operator authorized, and only to do those things.</p>

<h2>3. How we use and share it</h2>
<p>We use Google user data only to publish and manage our own videos. We do not sell it, we do not
share it with third parties, we do not use it for advertising, and we do not use it to train
artificial intelligence or machine learning models.</p>
<p>Legion Publicador's use and transfer of information received from Google APIs adheres to the
<a href="https://developers.google.com/terms/api-services-user-data-policy">Google API Services
User Data Policy</a>, including the Limited Use requirements.</p>

<h2>4. Storage and security</h2>
<p>The OAuth tokens are stored only on the operator's own computer, outside our code repository,
and are never published. We keep internal records about our own videos, such as video IDs, titles,
publishing dates and public view counts, to track our work.</p>

<h2>5. Retention and deletion</h2>
<p>Tokens are kept until they are revoked. You can revoke the tool's access at any time at
<a href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>. When
access is revoked, the tool can no longer act on the channel, and we delete the stored token.</p>

<h2>6. YouTube API Services</h2>
<p>This tool uses YouTube API Services. By using it you agree to the
<a href="https://www.youtube.com/t/terms">YouTube Terms of Service</a>. Google's handling of data is
described in the <a href="https://policies.google.com/privacy">Google Privacy Policy</a>.</p>

<h2>7. Changes and contact</h2>
<p>If this policy changes, we will update this page and its effective date. For questions, write to
the support email shown on this app's Google sign-in screen.</p>`,
);
