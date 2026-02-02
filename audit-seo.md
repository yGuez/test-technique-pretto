<h1>Audit SEO</h1>

<h2>1. Absence de Structured Data (Schema.org / JSON-LD)</h2>

<p>Le code ne génère aucune donnée structurée (JSON-LD) pour les articles ou les pages, ce qui limite la compréhension du contenu par les moteurs de recherche (rich snippets, featured snippets, etc.).</p>
    <strong>Exemples manquants :</strong>
    <ul>
        <li>Article (pour les posts WordPress)avec propriétés comme headline datePublished, author, publisher.</li>
        <li>BreadcrumbList pour la navigation.</li>
        <li>WebPage ou Organization pour le site global.</li>
        </ul>

<h2>2. Open Graph et Meta Tags Incomplets</h2>

<p>Il n'y a pas de balises pour les partages dans les reseaux sociaux.
Cela limite les possibilités de diffusion et pénalise indirectement le référencement naturel (SEO).</p>

<h2>3. Canonical URLs et Duplicate Content Risks</h2>

<p>Vérifier que l'url canonical récupérée depuis Wordpress est cohérente avec celle générée par Gatsby.</p>
<p>Faire attention au "Duplicate content potentiel" : Si l'ancien site était sous wordpress sans mode headless, les anciennes page pourraient être accéssible en créant du contenu dupliqué ce qui pénalise le SEO.
