# Atelier 1 — Gestion du code source avec Git

## 1. Présentation

Ce dépôt contient l'application web **Gestion des apprenants** réalisée dans le cadre de
l'atelier 1 du manuel DevOps. L'historique Git montre la création du projet, l'usage des
branches, une fusion avec conflit résolu, l'ajout d'un `.gitignore`, la publication de
deux versions et l'ajout d'une recherche d'apprenants.

## 2. Historique obtenu

```text
*   c8f5a99 (HEAD -> main) Merge branch 'feature/recherche-apprenants'
|\
| * 70b7886 (feature/recherche-apprenants) feat: ajouter la recherche d'apprenants
|/
* d35b4a9 (tag: v1.0.0) chore: ajouter le fichier .gitignore
*   5b2642c Résolution du conflit sur le titre
|\
| * f9616a1 (feature/titre-plateforme) Modification du titre de la plateforme
* |   ebda2b9 Merge branch 'feature/titre-universitaire'
|\ \
| |/
|/|
| * 679d548 (feature/titre-universitaire) Modification du titre universitaire
|/
*   2b25761 Merge branch 'feature/nombre-apprenants'
|\
| * 5e2c75c (feature/nombre-apprenants) Ajout du nombre d'apprenants
|/
* 52116b1 Initialisation de l'application
```

## 3. Commandes essentielles

```bash
git init -b main
git status
git add .
git commit -m "Initialisation de l'application"
git log --oneline

git switch -c feature/nombre-apprenants
# modification de index.html
git add index.html
git commit -m "Ajout du nombre d'apprenants"
git switch main
git merge --no-ff feature/nombre-apprenants

# simulation du conflit
git switch -c feature/titre-universitaire
git commit -am "Modification du titre universitaire"
git switch main
git switch -c feature/titre-plateforme
git commit -am "Modification du titre de la plateforme"
git switch main
git merge --no-ff feature/titre-universitaire
git merge --no-ff feature/titre-plateforme   # conflit
# résolution manuelle de README.md
git add README.md
git commit -m "Résolution du conflit sur le titre"

git tag -a v1.0.0 -m "Première version stable"
git tag
```

## 4. Résolution du conflit

Le conflit apparaît parce que les branches `feature/titre-universitaire` et
`feature/titre-plateforme` modifient la **même ligne** du fichier `README.md` à partir de
la même base. Git ne peut pas choisir automatiquement quel titre conserver.

Marqueurs observés :

```text
<<<<<<< HEAD
# Application de gestion universitaire
=======
# Plateforme de gestion des apprenants
>>>>>>> feature/titre-plateforme
```

Le titre retenu après revue est `# Plateforme de gestion des apprenants`. Les marqueurs
ont été supprimés, le fichier a été vérifié puis ajouté avec `git add README.md` avant le
commit de fusion.

## 5. Fichiers ignorés

Le fichier `.gitignore` contient :

```text
*.tmp
*.log
.env
node_modules/
.DS_Store
Thumbs.db
```

Vérification :

```text
$ touch test.log
$ git status --short
?? .gitignore
$ git check-ignore -v test.log
.gitignore:2:*.log	test.log
```

`test.log` n'apparaît pas dans `git status` : il est bien ignoré.

## 6. Exercice d'évaluation — recherche d'apprenants

La branche `feature/recherche-apprenants` ajoute :

- un champ de recherche ;
- une liste de trois apprenants ;
- un filtrage en temps réel avec affichage du nombre de résultats.

La fonctionnalité a été fusionnée dans `main`, puis la version `v1.1.0` a été créée.

## 7. Réponses aux questions

**Pourquoi exécuter `git add` avant `git commit` ?**
`git add` place les modifications dans l'index (la zone de préparation). `git commit`
enregistre uniquement le contenu de cet index dans l'historique. Cela permet de choisir
précisément les fichiers qui font partie du commit.

**À quoi sert `git status` ?**
Il affiche l'état du répertoire de travail et de l'index : fichiers modifiés, ajoutés,
supprimés ou non suivis.

**Que montre `git log --oneline` ?**
La liste compacte des commits (identifiant court et message), du plus récent au plus
ancien.

**Pourquoi une branche par fonctionnalité ?**
Elle isole le travail en cours, évite de perturber `main` et facilite la revue, les tests
et le retour arrière.

## 8. Versions publiées

| Tag | Contenu |
| --- | --- |
| `v1.0.0` | Application initiale, compteur d'apprenants, conflit résolu, `.gitignore` |
| `v1.1.0` | Ajout de la recherche d'apprenants |

## 9. Publication distante

Le dépôt est prêt à être publié :

```bash
git remote add origin git@github.com:UTILISATEUR/tp1-gestion-apprenants.git
git push -u origin main
git push origin --tags
```
