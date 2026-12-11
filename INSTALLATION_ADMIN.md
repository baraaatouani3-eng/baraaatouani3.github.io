# RUNNER JOURNEY — installation de l'espace administrateur

Cette version conserve le site statique GitHub Pages et ajoute `/admin/`. Elle utilise Supabase Auth, Database et Storage.

## 1. Configurer le projet
1. Dans Supabase > Authentication > Users, crée ou conserve le compte admin avec ton email et un mot de passe fort.
2. Ouvre `supabase_setup.sql` et remplace **toutes** les occurrences de `ADMIN_EMAIL_HERE` par l'email exact du compte admin.
3. Exécute le SQL dans Supabase > SQL Editor > New query.
4. Dans Supabase > Settings > API Keys, copie le **Project URL** et la **Publishable key**.
5. Ouvre `supabase-config.js` et remplace les deux valeurs `YOUR_...`.
   - La Publishable key est destinée au navigateur.
   - Ne copie jamais une Secret key ou `service_role` dans GitHub.

## 2. Publier sur GitHub Pages
Téléverse le contenu du dossier `RUNNER_JOURNEY` à la racine du dépôt GitHub existant, en conservant les dossiers `admin/` et les fichiers actuels. Accepte le remplacement de `index.html`, `script.js` et ajoute les nouveaux fichiers. Fais un commit sur `main`.

## 3. Tester
- Site public : `https://baraaatouani3-eng.github.io/`
- Admin : `https://baraaatouani3-eng.github.io/admin/`
- Connecte-toi avec l'utilisateur Supabase créé dans Authentication > Users.
- Ajoute une photo de test et une course de test, puis vérifie leur affichage sur la page publique.

## Sécurité importante
- Le dossier `/admin/` n'est pas secret : la sécurité réelle est assurée par Supabase Auth et les règles RLS du SQL.
- Seul l'email admin configuré dans les politiques peut modifier les tables et téléverser/supprimer les fichiers.
- Les médias du bucket sont publics en lecture afin que les visiteurs puissent voir les photos/vidéos publiées. Ne téléverse rien de privé.
- Les clés publiques peuvent apparaître dans le code du site; les clés secrètes ne le doivent jamais.
- Active la confirmation d'email et utilise un mot de passe unique et robuste.
- Les quotas gratuits de Supabase s'appliquent, notamment au stockage et au trafic.
