<h1>Partie 1 : Analyse du code</h1>

<h2> Problème 1 : Absence de Gestion des Erreurs dans sourceNodes</h2>

<p>En regardant le code la première chose qui m'a sauté au yeux c'est le manque de gestion des erreurs des requètes api</p>

<p>En cas d’échec d’une API, le processus de compilation est interrompu sans message d’erreur explicite, ce qui empêche d’identifier la cause du problème.</p>

<strong>Solution:</strong>

<p>Encapsuler les appels API dans des try/catch ou utiliser des Promesses avec .catch() pour une meilleure gestion des erreurs</p>

<h2>Problème 2 : Auncune limite lors de l'appel api Trustpilot </h2>

<p>La récupération des reviews Trustpilot se fait de manière séquentielle (boucle while) sans parallélisation, et sans contrôle du nombre total de requêtes.</p>

<p>Trustpilot pourrait bloquer les requêtes si elles sont trop fréquentes. (rate limit).</p>

<p>Le système peut rencontrer des problèmes de mémoire et planter si trop de reviews sont retournées par l'api.</p>

<p>En plus, les reviews ne sont jamais transformés en nodes GraphQL.</p>

<strong>Solution :</strong>

<p>Limiter le nombre de requète pour ne récupérer que les dernières reviews</p>

<h2>Problème 3 : Ajouter un cache pour les api externes</h2>

<p>Les requêtes vers api.pretto.fr et Trustpilot sont refaites à chaque build, même si les données n'ont pas changé. Utiliser un cache</p>

<p>En plus lors de la creation des pages, les memes rates sont copiés dans le context donc duppliqués pour chaque page<code> rates: rates.slice(0, 10) </code>il faudrait aussi optimiser la requête pour prendre que les 10 derniers automatiquement depuis l'api</p>
