<h1>Test Technique Migration Gatsby → Framework Moderne (V2)<h1>

<h2>Choix de Stack (pourquoi ce framework ?)</h2>

<p>Next.js apparaît comme un choix pertinent pour plusieurs raisons :
Vous restez dans l’écosystème React, sans changement radical de stack. De plus, Next.js bénéficie d’un écosystème plus large, offrant davantage de ressources et une communauté active. Il permet un déploiement simplifié, notamment via Vercel, et propose différents modes de rendu (SSR, SSG, ISR) adaptés à divers cas d’usage. Enfin, son support natif de TypeScript garantit un code plus clair et plus robuste.</p>

<h2>Stratégie de Rendering (SSG/ISR/SSR)</h2>

<p>L'ISR me semble etre la stratégie de rendering la plus adaptée à votre besoin.</p>
<p>En effet, l’ISR utilise une approche hybride entre le SSG et le SSR qui permet de combiner les avantages des deux mondes : des pages statiques pré-rendues pour des performances optimales (comme le SSG), tout en autorisant des mises à jour dynamiques à la demande (comme le SSR), sans sacrifier la scalabilité ou le SEO.
Il permet aussi de de mettre à jour des pages individuelles sans reconstruire l'ensemble du site, ce qui peut être plus efficace et rentable pour les grands sites comme le votre.</p>
<p> En théorie dans votre cas,  plus besoin de rebuilds complets de 15 minutes pour 1500 pages, seules les pages modifiées sont mises à jour.</p>

<h2>Stratégie de Caching</h2>

<p>Revalidate pour du contenu mis à jour régulièrement.</p>

<p>Permet des mise à jour sans rebuild complet</p>

<h2>Seo implementation</h2>

<p>Voir code fourni</p>
